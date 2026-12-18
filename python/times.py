def to_seconds(times):
    hms = times.str.strip().str.split(':', expand=True).astype(int)
    return hms[0] * 3600 + hms[1] * 60 + hms[2]
