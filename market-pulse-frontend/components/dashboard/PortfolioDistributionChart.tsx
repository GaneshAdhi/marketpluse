
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Asset } from '../../types';

interface PortfolioDistributionChartProps {
  assets: Asset[];
}

const COLORS = ['#6366F1', '#3B82F6', '#10B981', '#EF4444', '#F59E0B'];

const PortfolioDistributionChart: React.FC<PortfolioDistributionChartProps> = ({ assets }) => {
  
  const data = useMemo(() => {
    const totalValue = assets.reduce((sum, asset) => sum + asset.currentPrice, 0);
    if (totalValue === 0) return [];
    return assets.map(asset => ({
      name: asset.symbol,
      value: (asset.currentPrice / totalValue) * 100, // as percentage
    }));
  }, [assets]);


  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-80 flex flex-col">
      <h3 className="text-lg font-bold text-gray-100 mb-2">Portfolio Distribution</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
            nameKey="name"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568', borderRadius: '0.5rem' }}
            formatter={(value: number, name: string) => [`${value.toFixed(2)}%`, name]}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PortfolioDistributionChart;
