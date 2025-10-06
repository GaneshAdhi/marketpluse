
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Contact } from '../../types';

interface CrmStatusChartProps {
  contacts: Contact[];
}

const CrmStatusChart: React.FC<CrmStatusChartProps> = ({ contacts }) => {
  const statusCounts = contacts.reduce((acc, contact) => {
    acc[contact.status] = (acc[contact.status] || 0) + 1;
    return acc;
  }, {} as Record<Contact['status'], number>);

  const data = [
    { name: 'Leads', value: statusCounts.Lead || 0, color: '#FBBF24' },
    { name: 'Contacts', value: statusCounts.Contact || 0, color: '#60A5FA' },
    { name: 'Clients', value: statusCounts.Client || 0, color: '#4ADE80' },
  ];

  return (
    <div className="bg-gray-800 p-4 rounded-lg shadow-lg h-80">
      <h3 className="text-lg font-bold text-gray-100 mb-2">CRM Pipeline</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
          <XAxis dataKey="name" stroke="#A0AEC0" />
          <YAxis stroke="#A0AEC0" allowDecimals={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568', borderRadius: '0.5rem' }}
            cursor={{fill: 'rgba(136, 132, 216, 0.1)'}}
          />
          <Bar dataKey="value" name="Count">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CrmStatusChart;
