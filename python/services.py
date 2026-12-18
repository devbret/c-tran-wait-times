from collections import Counter
from datetime import datetime

import pandas as pd

DAY_COLUMNS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']


def services_by_date(calendar, calendar_dates):
    services = {}
    if calendar is not None:
        for row in calendar.itertuples(index=False):
            start = pd.to_datetime(row.start_date, format='%Y%m%d')
            end = pd.to_datetime(row.end_date, format='%Y%m%d')
            for day in pd.date_range(start, end):
                if getattr(row, DAY_COLUMNS[day.dayofweek]) == '1':
                    services.setdefault(day.strftime('%Y%m%d'), set()).add(row.service_id)
    if calendar_dates is not None:
        for row in calendar_dates.itertuples(index=False):
            active = services.setdefault(row.date, set())
            if row.exception_type == '1':
                active.add(row.service_id)
            else:
                active.discard(row.service_id)
    return services


def typical_weekday(services):
    weekdays = {
        date: frozenset(ids)
        for date, ids in services.items()
        if ids and datetime.strptime(date, '%Y%m%d').weekday() < 5
    }
    if not weekdays:
        raise SystemExit('No weekday service found in the feed; pass --date YYYYMMDD.')
    most_common = Counter(weekdays.values()).most_common(1)[0][0]
    return min(date for date, ids in weekdays.items() if ids == most_common)
