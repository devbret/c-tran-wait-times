import pandas as pd

from .times import to_seconds


def filter_active_trips(stop_times, trips, active_services):
    stop_times = stop_times.merge(trips[['trip_id', 'service_id']], on='trip_id')
    stop_times = stop_times[stop_times['service_id'].isin(active_services)].copy()
    return stop_times


def wait_times(stop_times):
    stop_times = stop_times.copy()
    stop_times['stop_sequence'] = stop_times['stop_sequence'].astype(int)
    stop_times['departure_time'] = stop_times['departure_time'].fillna(stop_times['arrival_time'])

    last_stop = stop_times['stop_sequence'] == stop_times.groupby('trip_id')['stop_sequence'].transform('max')
    no_pickup = stop_times['pickup_type'].eq('1')
    boardings = stop_times[~last_stop & ~no_pickup].dropna(subset=['departure_time'])
    boardings = boardings.assign(departure_secs=to_seconds(boardings['departure_time']))
    boardings = boardings.sort_values(['stop_id', 'departure_secs'])

    gaps = pd.DataFrame({
        'stop_id': boardings['stop_id'],
        'headway': boardings.groupby('stop_id')['departure_secs'].diff().div(60),
    }).dropna()
    totals = gaps.assign(headway_sq=gaps['headway'] ** 2).groupby('stop_id')[['headway', 'headway_sq']].sum()
    totals = totals[totals['headway'] > 0]
    return (totals['headway_sq'] / (2 * totals['headway'])).rename('wait_time').reset_index()
