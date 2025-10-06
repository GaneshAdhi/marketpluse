
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { Asset } from '../../types';
import { CustomChartTooltip } from '../shared/CustomChartTooltip';

interface VolumeChartProps {
  asset: Asset;
  color: string;
}

const VolumeChart: React.FC<VolumeChartProps> = ({ asset, color }) => {
  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-64">
        <h3 className="text-lg font-bold text-gray-100 mb-2">Volume ({asset.symbol})</h3>
        <ResponsiveContainer width="100%" height="90%">
            <BarChart data={asset.volumeHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                <XAxis 
                    dataKey="time" 
                    stroke="#A0AEC0" 
                    tickFormatter={(time) => new Date(time).toLocaleTimeString()}
                    minTickGap={60}
                />
                <YAxis 
                    stroke="#A0AEC0" 
                    tickFormatter={(vol) => `${(vol / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomChartTooltip payloadType="volume" />} />
                <Bar dataKey="volume" fill={color} opacity={0.6} />
            </BarChart>
        </ResponsiveContainer>
    </div>
  );
};

export default VolumeChart;
