import React from 'react';
import {
  PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../utils/costCalculator';

const COLORS = {
  personnel: '#3b82f6',
  infrastructure: '#10b981',
  implementation: '#f59e0b',
  operational: '#ef4444',
  contingency: '#8b5cf6',
  overhead: '#ec4899'
};

const CostCharts = ({ policy }) => {
  if (!policy) return null;

  // Prepare data for pie chart
  const pieData = [
    { name: 'Personnel', value: policy.breakdown.personnel },
    { name: 'Infrastructure', value: policy.breakdown.infrastructure },
    { name: 'Implementation', value: policy.breakdown.implementation },
    { name: 'Operational', value: policy.breakdown.operational },
    { name: 'Contingency', value: policy.breakdown.contingency },
    { name: 'Overhead', value: policy.breakdown.overhead }
  ].filter(item => item.value > 0);

  // Prepare data for bar chart
  const barData = [
    {
      category: 'Personnel',
      amount: policy.breakdown.personnel,
      color: COLORS.personnel
    },
    {
      category: 'Infrastructure',
      amount: policy.breakdown.infrastructure,
      color: COLORS.infrastructure
    },
    {
      category: 'Implementation',
      amount: policy.breakdown.implementation,
      color: COLORS.implementation
    },
    {
      category: 'Operational',
      amount: policy.breakdown.operational,
      color: COLORS.operational
    },
    {
      category: 'Contingency',
      amount: policy.breakdown.contingency,
      color: COLORS.contingency
    },
    {
      category: 'Overhead',
      amount: policy.breakdown.overhead,
      color: COLORS.overhead
    }
  ].filter(item => item.amount > 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold">{payload[0].name}</p>
          <p className="text-primary-600">
            {formatCurrency(payload[0].value)}
          </p>
          <p className="text-sm text-gray-600">
            {((payload[0].value / policy.totalCost) * 100).toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Cost Visualizations
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Pie Chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Cost Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[entry.name.toLowerCase()]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {pieData.map((entry) => (
              <div key={entry.name} className="flex items-center">
                <div
                  className="w-4 h-4 rounded mr-2"
                  style={{ backgroundColor: COLORS[entry.name.toLowerCase()] }}
                />
                <span className="text-sm text-gray-700">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bar Chart */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
            Cost Breakdown
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="category"
                angle={-45}
                textAnchor="end"
                height={100}
                interval={0}
                tick={{ fontSize: 12 }}
              />
              <YAxis
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                tick={{ fontSize: 12 }}
              />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #ccc',
                  borderRadius: '4px'
                }}
              />
              <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cost Metrics */}
      <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Personnel</p>
          <p className="text-xl font-bold text-blue-700">
            {formatCurrency(policy.breakdown.personnel)}
          </p>
        </div>

        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Infrastructure</p>
          <p className="text-xl font-bold text-green-700">
            {formatCurrency(policy.breakdown.infrastructure)}
          </p>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Implementation</p>
          <p className="text-xl font-bold text-yellow-700">
            {formatCurrency(policy.breakdown.implementation)}
          </p>
        </div>

        <div className="bg-red-50 p-4 rounded-lg">
          <p className="text-sm text-gray-600 mb-1">Operational</p>
          <p className="text-xl font-bold text-red-700">
            {formatCurrency(policy.breakdown.operational)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CostCharts;
