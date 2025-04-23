def present_value(future_value, rate, periods):
    return future_value / (1 + rate) ** periods

def future_value(present_value, rate, periods):
    return present_value * (1 + rate) ** periods
