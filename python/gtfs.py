import os

import pandas as pd

STOP_TIME_COLUMNS = [
    'trip_id',
    'arrival_time',
    'departure_time',
    'stop_id',
    'stop_sequence',
    'pickup_type',
]


def read_table(feed_dir, name, required=True, **kwargs):
    path = os.path.join(feed_dir, name)
    if not required and not os.path.exists(path):
        return None
    return pd.read_csv(path, dtype=str, encoding='utf-8-sig', **kwargs)
