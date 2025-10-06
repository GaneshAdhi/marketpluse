
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { Asset } from '../../types';
import { CustomChartTooltip } from '../shared/CustomChartTooltip';

interface AssetRsiChartProps {
  asset: Asset;
}

const AssetRsiChart: React.FC<AssetRsiChartProps> = ({ asset }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-64">
        <h3 className="text-lg font-bold text-gray-100 mb-2">RSI ({asset.symbol})</h3>
        <ResponsiveContainer width="100%" height="90%">
            <LineChart data={asset.rsiHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis 
                    dataKey="time" 
                    stroke="#A0AEC0" 
                    tickFormatter={(time) => new Date(time).toLocaleTimeString()}
                    minTickGap={60}
                />
                <YAxis stroke="#A0AEC0" domain={[0, 100]} />
                <Tooltip content={<CustomChartTooltip payloadType="RSI" />} />
                <ReferenceLine y={70} label={{ value: "Overbought", position: 'insideTopRight', fill: '#A0AEC0', fontSize: 12 }} stroke="#F87171" strokeDasharray="3 3" />
                <ReferenceLine y={30} label={{ value: "Oversold", position: 'insideBottomRight', fill: '#A0AEC0', fontSize: 12 }} stroke="#34D399" strokeDasharray="3 3" />
                <Line type="monotone" dataKey="value" name="RSI" stroke="#8B5CF6" strokeWidth={2} dot={false} />
            </LineChart>
        </ResponsiveContainer>
    </div>
  );
};

export default AssetRsiChart;
