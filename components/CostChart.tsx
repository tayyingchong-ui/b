import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import { BUDGET_DATA } from '../constants';

const CostChart: React.FC = () => {
  const totalEuro = BUDGET_DATA.reduce((acc, item) => acc + item.value, 0);
  const totalTWD = totalEuro * 35; // Approx exchange rate

  const dailyComparisonData = [
    { name: 'Day 1', amount: 4800 },
    { name: 'Day 2', amount: 4500 },
    { name: 'Day 3', amount: 3200 },
    { name: 'Limit', amount: 5000 },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Budget Distribution */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Total Budget Breakdown</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={BUDGET_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                label={({ name, percent }) => `${(percent * 100).toFixed(0)}%`}
              >
                {BUDGET_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => `€${value}`} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-slate-500">Est. Total: <span className="font-bold text-slate-900">€{totalEuro} (~{totalTWD.toLocaleString()} TWD)</span></p>
        </div>
      </div>

      {/* Daily Cap Comparison */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Daily Spend vs. Limit (TWD)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyComparisonData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#f1f5f9' }} />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                 {dailyComparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.name === 'Limit' ? '#ef4444' : '#3b82f6'} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center">
          <p className="text-sm text-slate-500">Target: <span className="font-bold text-red-500">5,000 TWD/Day</span></p>
        </div>
      </div>
    </div>
  );
};

export default CostChart;