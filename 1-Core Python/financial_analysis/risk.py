def sharpe_ratio(returns, risk_free_rate):
    import numpy as np
    return (np.mean(returns) - risk_free_rate) / np.std(returns)

def beta(stock_returns, market_returns):
    import numpy as np
    covariance = np.cov(stock_returns, market_returns)[0, 1]
    market_variance = np.var(market_returns)
