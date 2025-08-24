import React from 'react';
import PortfolioPerformance from './PortfolioPerformance';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Portfolio Performance Tracker
            </h1>
            <p className="text-lg text-gray-600">
              Track your investments, analyze performance, and simulate new purchases
            </p>
          </div>
          
          <PortfolioPerformance />
        </div>
      </div>
    </div>
  );
}

export default App;
