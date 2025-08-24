import React, { useState, useMemo } from 'react';

const PortfolioPerformance = () => {
  // Initial portfolio data
  const initialPortfolioData = [
    { symbol: 'AAPL', shares: 10, purchasePrice: 150, currentPrice: 175 },
    { symbol: 'GOOGL', shares: 5, purchasePrice: 2500, currentPrice: 2700 },
    { symbol: 'TSLA', shares: 8, purchasePrice: 800, currentPrice: 750 },
    { symbol: 'HDFC AMC', type: 'MF', units: 8, nav: 8, currentPrice: 11 },
  ];
  // initialPortfolioData = Parameter passed to the function
  // portfolioData = current value of the state
  const [portfolioData, setPortfolioData] = useState(initialPortfolioData);
  const [sortBy, setSortBy] = useState('symbol');
  const [buyForm, setBuyForm] = useState({
    symbol: '',
    shares: '',
    purchasePrice: '',
    type: 'stock'
  });

  // Calculate performance for a single asset
  // (asset) = Parameter in parentheses
  const calculatePerformance = (asset) => {
    const isMutualFund = asset.type === 'MF';
    const quantity = isMutualFund ? asset.units : asset.shares;
    const buyPrice = isMutualFund ? asset.nav : asset.purchasePrice;
    
    const costBasis = quantity * buyPrice;
    const currentValue = quantity * asset.currentPrice;
    const gainLoss = currentValue - costBasis;
    const gainLossPercent = costBasis > 0 ? (gainLoss / costBasis) * 100 : 0;

    return {
      costBasis,
      currentValue,
      gainLoss,
      gainLossPercent
    };
  };

  // Calculate totals for the entire portfolio
  const calculateTotals = (data) => {
    return data.reduce((totals, asset) => {
      const performance = calculatePerformance(asset);
      return {
        totalInvested: totals.totalInvested + performance.costBasis,
        totalValue: totals.totalValue + performance.currentValue,
        totalGainLoss: totals.totalGainLoss + performance.gainLoss
      };
    }, { totalInvested: 0, totalValue: 0, totalGainLoss: 0 });
  };

  // Calculate portfolio totals
  const portfolioTotals = useMemo(() => {
    return calculateTotals(portfolioData);
  }, [portfolioData]);

  // Calculate overall gain/loss percentage
  const overallGainLossPercent = useMemo(() => {
    return portfolioTotals.totalInvested > 0 
      ? (portfolioTotals.totalGainLoss / portfolioTotals.totalInvested) * 100 
      : 0;
  }, [portfolioTotals]);

  // Sort portfolio data
  const sortedPortfolioData = useMemo(() => {
    const sorted = [...portfolioData];
    
    switch (sortBy) {
      case 'gainPercent':
        return sorted.sort((a, b) => {
          const perfA = calculatePerformance(a);
          const perfB = calculatePerformance(b);
          return perfB.gainLossPercent - perfA.gainLossPercent;
        });
      case 'gainLoss':
        return sorted.sort((a, b) => {
          const perfA = calculatePerformance(a);
          const perfB = calculatePerformance(b);
          return perfB.gainLoss - perfA.gainLoss;
        });
      case 'currentValue':
        return sorted.sort((a, b) => {
          const perfA = calculatePerformance(a);
          const perfB = calculatePerformance(b);
          return perfB.currentValue - perfA.currentValue;
        });
      case 'symbol':
      default:
        return sorted.sort((a, b) => a.symbol.localeCompare(b.symbol));
    }
  }, [portfolioData, sortBy]);

  // Handle buying more assets
  const handleBuyMore = (e) => {
    e.preventDefault();
    
    const { symbol, shares, purchasePrice, type } = buyForm;
    
    if (!symbol || !shares || !purchasePrice) {
      alert('Please fill in all fields');
      return;
    }

    const newAsset = {
      symbol: symbol.toUpperCase(),
      type: type,
      [type === 'MF' ? 'units' : 'shares']: parseFloat(shares),
      [type === 'MF' ? 'nav' : 'purchasePrice']: parseFloat(purchasePrice),
      currentPrice: parseFloat(purchasePrice) // Assume current price equals purchase price for new buys
    };

    setPortfolioData(prev => [...prev, newAsset]);
    
    // Reset form
    setBuyForm({
      symbol: '',
      shares: '',
      purchasePrice: '',
      type: 'stock'
    });
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  // Format percentage
  const formatPercentage = (percent) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Portfolio Summary */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Portfolio Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Portfolio Value</p>
            <p className="text-3xl font-bold text-gray-800">
              {formatCurrency(portfolioTotals.totalValue)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Total Invested</p>
            <p className="text-3xl font-bold text-gray-800">
              {formatCurrency(portfolioTotals.totalInvested)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-2">Overall Gain/Loss</p>
            <p className={`text-3xl font-bold ${portfolioTotals.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatCurrency(portfolioTotals.totalGainLoss)}
            </p>
            <p className={`text-lg ${overallGainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {formatPercentage(overallGainLossPercent)}
            </p>
          </div>
        </div>
      </div>

      {/* Controls Section */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Controls</h3>
        
        {/* Sorting */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sort Assets By:
          </label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="symbol">Symbol</option>
            <option value="gainPercent">Gain %</option>
            <option value="gainLoss">Gain/Loss ($)</option>
            <option value="currentValue">Current Value</option>
          </select>
        </div>

        {/* Buy More Form */}
        <div className="border-t pt-6">
          <h4 className="text-lg font-semibold text-gray-800 mb-4">Buy More Assets</h4>
          <form onSubmit={handleBuyMore} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Asset Type
                </label>
                <select
                  value={buyForm.type}
                  onChange={(e) => setBuyForm(prev => ({ ...prev, type: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="stock">Stock</option>
                  <option value="MF">Mutual Fund</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Symbol
                </label>
                <input
                  type="text"
                  value={buyForm.symbol}
                  onChange={(e) => setBuyForm(prev => ({ ...prev, symbol: e.target.value }))}
                  placeholder="e.g., AAPL"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {buyForm.type === 'MF' ? 'Units' : 'Shares'}
                </label>
                <input
                  type="number"
                  value={buyForm.shares}
                  onChange={(e) => setBuyForm(prev => ({ ...prev, shares: e.target.value }))}
                  placeholder="0"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {buyForm.type === 'MF' ? 'NAV' : 'Purchase Price'}
                </label>
                <input
                  type="number"
                  value={buyForm.purchasePrice}
                  onChange={(e) => setBuyForm(prev => ({ ...prev, purchasePrice: e.target.value }))}
                  placeholder="0.00"
                  step="0.01"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
                >
                  Buy
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Asset Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">Portfolio Assets</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Symbol
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {buyForm.type === 'MF' ? 'Units' : 'Shares'}
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Buy Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gain/Loss ($)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Gain/Loss (%)
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sortedPortfolioData.map((asset, index) => {
                const performance = calculatePerformance(asset);
                const isMutualFund = asset.type === 'MF';
                const quantity = isMutualFund ? asset.units : asset.shares;
                const buyPrice = isMutualFund ? asset.nav : asset.purchasePrice;
                
                return (
                  <tr key={`${asset.symbol}-${index}`} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {asset.symbol}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {isMutualFund ? 'Mutual Fund' : 'Stock'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {quantity}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(buyPrice)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(asset.currentPrice)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(performance.currentValue)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      performance.gainLoss >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {formatCurrency(performance.gainLoss)}
                    </td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${
                      performance.gainLossPercent >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {formatPercentage(performance.gainLossPercent)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PortfolioPerformance;
