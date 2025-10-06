import React from 'react';
import { TooltipProps } from 'recharts';
import { NameType, ValueType } from 'recharts/types/component/DefaultTooltipContent';

interface CustomChartTooltipProps extends TooltipProps<ValueType, NameType> {
  payloadType: 'price' | 'RSI' | 'volume' | 'MACD';
}

// FIX: Changed component from `React.FC` to a standard function declaration.
// This resolves a TypeScript type inference issue where properties (`payload`, `label`)
// inherited from recharts' `TooltipProps` were not being correctly recognized.
export const CustomChartTooltip = (props: CustomChartTooltipProps) => {
  const { active, payload, label, payloadType } = props;

  if (active && payload && payload.length) {
    const time = new Date(label as number | string).toLocaleString();
    
    let content;
    switch (payloadType) {
        case 'price':
            content = <p className="text-indigo-400">{`Price: $${Number(payload[0].value).toFixed(2)}`}</p>;
            break;
        case 'RSI':
            content = <p className="text-indigo-400">{`RSI: ${Number(payload[0].value).toFixed(2)}`}</p>;
            break;
        case 'volume':
            content = <p className="text-indigo-400">{`Volume: ${Number(payload[0].value).toLocaleString()}`}</p>;
            break;
        case 'MACD':
            content = (
                <div>
                    <p className="text-blue-400">{`MACD: ${Number(payload.find(p => p.dataKey === 'macd')?.value).toFixed(2)}`}</p>
                    <p className="text-orange-400">{`Signal: ${Number(payload.find(p => p.dataKey === 'signal')?.value).toFixed(2)}`}</p>
                    <p className="text-gray-400">{`Histogram: ${Number(payload.find(p => p.dataKey === 'histogram')?.value).toFixed(2)}`}</p>
                </div>
            );
            break;
        default:
            content = <p>{`${payload[0].name}: ${payload[0].value}`}</p>;
    }

    return (
      <div className="bg-gray-900/80 p-3 rounded-md border border-gray-700 shadow-lg">
        <p className="text-gray-300 text-sm mb-2">{time}</p>
        {content}
      </div>
    );
  }

  return null;
};