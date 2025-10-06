
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Asset } from '../../types';
import { CustomChartTooltip } from '../shared/CustomChartTooltip';

interface AssetPriceChartProps {
  asset: Asset;
  color: string;
}

const AssetPriceChart: React.FC<AssetPriceChartProps> = ({ asset, color }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-96">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-bold text-gray-100">{asset.name} ({asset.symbol}) Price</h3>
        <div className="text-right">
            <p className="text-2xl font-bold text-white">${asset.currentPrice.toFixed(2)}</p>
            <p className={`text-sm font-semibold ${asset.priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {asset.priceChange.toFixed(2)} ({asset.priceChangePercent.toFixed(2)}%)
            </p>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="85%">
        <LineChart data={asset.priceHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis 
            dataKey="time"
            stroke="#A0AEC0" 
            tickFormatter={(time) => new Date(time).toLocaleTimeString()}
            minTickGap={60}
          />
          <YAxis stroke="#A0AEC0" domain={['dataMin', 'dataMax']} tickFormatter={(price) => `$${Number(price).toFixed(2)}`} />
          <Tooltip content={<CustomChartTooltip payloadType="price" />} />
          <Line type="monotone" dataKey="price" stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default AssetPriceChart;
