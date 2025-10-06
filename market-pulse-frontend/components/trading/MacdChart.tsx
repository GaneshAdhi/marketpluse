
import React from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { Asset } from '../../types';
import { CustomChartTooltip } from '../shared/CustomChartTooltip';

interface MacdChartProps {
  asset: Asset;
}

const MacdChart: React.FC<MacdChartProps> = ({ asset }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-64">
        <h3 className="text-lg font-bold text-gray-100 mb-2">MACD ({asset.symbol})</h3>
        <ResponsiveContainer width="100%" height="90%">
            <ComposedChart data={asset.macdHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis 
                    dataKey="time" 
                    stroke="#A0AEC0" 
                    tickFormatter={(time) => new Date(time).toLocaleTimeString()}
                    minTickGap={60}
                />
                <YAxis stroke="#A0AEC0" />
                <Tooltip content={<CustomChartTooltip payloadType="MACD" />} />
                <Legend />
                <Bar dataKey="histogram" barSize={20} fill="#A0AEC0" />
                <Line type="monotone" dataKey="macd" stroke="#3B82F6" strokeWidth={2} dot={false} name="MACD" />
                <Line type="monotone" dataKey="signal" stroke="#F59E0B" strokeWidth={2} dot={false} name="Signal" />
            </ComposedChart>
        </ResponsiveContainer>
    </div>
  );
};

export default MacdChart;
