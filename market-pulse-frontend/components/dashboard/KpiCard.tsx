
import React from 'react';

interface KpiCardProps {
  title: string;
  value: string;
  icon: React.ElementType;
  color: 'indigo' | 'blue' | 'red' | 'green';
}

export const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon: Icon, color }) => {
  const colorClasses = {
    indigo: 'from-indigo-500 to-purple-600',
    blue: 'from-blue-500 to-sky-600',
    red: 'from-red-500 to-pink-600',
    green: 'from-green-500 to-teal-600',
  };

  return (
    <div className={`bg-gradient-to-br ${colorClasses[color]} p-6 rounded-xl shadow-2xl`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-white/80">{title}</p>
          <p className="text-3xl font-bold text-white">{value}</p>
        </div>
        <div className="bg-white/20 p-3 rounded-full">
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
};
