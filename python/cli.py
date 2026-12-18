import argparse

from .analysis import filter_active_trips, wait_times
from .gtfs import STOP_TIME_COLUMNS, read_table
from .services import services_by_date, typical_weekday


def main():
    parser = argparse.ArgumentParser(description='Estimate the average rider wait time at each stop from a GTFS feed.')
    parser.add_argument('--feed-dir', default='.', help='directory containing the GTFS .txt files')
    parser.add_argument('--date', help='service date to analyze as YYYYMMDD (default: a typical weekday in the feed)')
    parser.add_argument('--output', default='wait_time_per_stop.csv')
    args = parser.parse_args()

    stops = read_table(args.feed_dir, 'stops.txt')
    trips = read_table(args.feed_dir, 'trips.txt')
    stop_times = read_table(
        args.feed_dir, 'stop_times.txt', usecols=lambda c: c in STOP_TIME_COLUMNS
    ).reindex(columns=STOP_TIME_COLUMNS)
    services = services_by_date(
        read_table(args.feed_dir, 'calendar.txt', required=False),
        read_table(args.feed_dir, 'calendar_dates.txt', required=False),
    )

    trip_services = set(trips['service_id'])
    services = {date: ids & trip_services for date, ids in services.items()}
    date = args.date or typical_weekday(services)
    active = services.get(date)
    if not active:
        raise SystemExit(f'No trips run on {date}.')

    stop_times = filter_active_trips(stop_times, trips, active)
    wait_time = wait_times(stop_times)

    wait_time_per_stop = stops[['stop_id', 'stop_lat', 'stop_lon']].merge(wait_time, on='stop_id')
    wait_time_per_stop.to_csv(args.output, index=False)

    print(f'Service date {date}: {stop_times["trip_id"].nunique()} trips, '
          f'{len(wait_time_per_stop)} stops written to {args.output}')
    print(wait_time_per_stop.head())
