import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Asset } from '../../types';

interface AssetPerformanceChartProps {
  assets: Asset[];
}

const AssetPerformanceChart: React.FC<AssetPerformanceChartProps> = ({ assets }) => {
  const data = assets.map(asset => ({
    name: asset.symbol,
    change: parseFloat(asset.priceChangePercent.toFixed(2)),
  }));

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-80">
      <h3 className="text-lg font-bold text-gray-100 mb-2">Asset Performance (24h)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="name" stroke="#A0AEC0" />
          <YAxis stroke="#A0AEC0" unit="%" />
          <Tooltip 
            contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568', borderRadius: '0.5rem' }}
            formatter={(value: number) => [`${value.toFixed(2)}%`, 'Change']}
            cursor={{fill: 'rgba(136, 132, 216, 0.1)'}}
          />
          <Bar dataKey="change">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.change >= 0 ? '#34D399' : '#F87171'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetPerformanceChart;
