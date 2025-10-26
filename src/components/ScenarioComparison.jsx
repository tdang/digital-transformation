import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { formatCurrency } from '../utils/costCalculator';

const ScenarioComparison = ({ policies, onDelete, onSelect, selectedId }) => {
  if (!policies || policies.length < 2) return null;

  // Prepare comparison data
  const comparisonData = policies.map(policy => ({
    name: policy.name.substring(0, 20) + (policy.name.length > 20 ? '...' : ''),
    fullName: policy.name,
    Personnel: policy.breakdown.personnel,
    Infrastructure: policy.breakdown.infrastructure,
    Implementation: policy.breakdown.implementation,
    Operational: policy.breakdown.operational,
    Total: policy.totalCost,
    id: policy.id
  }));

  // Find min and max costs
  const costs = policies.map(p => p.totalCost);
  const minCost = Math.min(...costs);
  const maxCost = Math.max(...costs);
  const avgCost = costs.reduce((a, b) => a + b, 0) / costs.length;

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-lg">
          <p className="font-semibold mb-2">{payload[0].payload.fullName}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Scenario Comparison
      </h2>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Lowest Cost</h3>
          <p className="text-2xl font-bold text-green-700">
            {formatCurrency(minCost)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {policies.find(p => p.totalCost === minCost)?.name}
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Average Cost</h3>
          <p className="text-2xl font-bold text-blue-700">
            {formatCurrency(avgCost)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            Across {policies.length} scenarios
          </p>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="text-sm font-medium text-gray-600 mb-1">Highest Cost</h3>
          <p className="text-2xl font-bold text-red-700">
            {formatCurrency(maxCost)}
          </p>
          <p className="text-xs text-gray-600 mt-1">
            {policies.find(p => p.totalCost === maxCost)?.name}
          </p>
        </div>
      </div>

      {/* Comparison Chart */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Cost Breakdown Comparison
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="name"
              angle={-45}
              textAnchor="end"
              height={100}
              interval={0}
              tick={{ fontSize: 11 }}
            />
            <YAxis
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11 }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="Personnel" stackId="a" fill="#3b82f6" />
            <Bar dataKey="Infrastructure" stackId="a" fill="#10b981" />
            <Bar dataKey="Implementation" stackId="a" fill="#f59e0b" />
            <Bar dataKey="Operational" stackId="a" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Detailed Comparison Table */}
      <div className="overflow-x-auto">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Detailed Comparison
        </h3>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Scenario
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Timeline
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Personnel
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Infrastructure
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Implementation
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Operational
              </th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Cost
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {policies.map((policy) => (
              <tr
                key={policy.id}
                className={`${
                  selectedId === policy.id ? 'bg-primary-50' : 'hover:bg-gray-50'
                } cursor-pointer transition-colors`}
                onClick={() => onSelect(policy)}
              >
                <td className="px-4 py-3 text-sm font-medium text-gray-900">
                  {policy.name}
                </td>
                <td className="px-4 py-3 text-sm text-right text-gray-600">
                  {policy.timeline}m
                </td>
                <td className="px-4 py-3 text-sm text-right text-gray-900">
                  {formatCurrency(policy.breakdown.personnel)}
                </td>
                <td className="px-4 py-3 text-sm text-right text-gray-900">
                  {formatCurrency(policy.breakdown.infrastructure)}
                </td>
                <td className="px-4 py-3 text-sm text-right text-gray-900">
                  {formatCurrency(policy.breakdown.implementation)}
                </td>
                <td className="px-4 py-3 text-sm text-right text-gray-900">
                  {formatCurrency(policy.breakdown.operational)}
                </td>
                <td className="px-4 py-3 text-sm text-right font-bold text-primary-700">
                  {formatCurrency(policy.totalCost)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cost Differences */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          Analysis
        </h3>
        <div className="text-sm text-gray-700 space-y-1">
          <p>
            Cost Range: {formatCurrency(maxCost - minCost)} difference between highest
            and lowest scenarios
          </p>
          <p>
            Cost Variance: {((((maxCost - minCost) / avgCost) * 100).toFixed(1))}% variation
            from average
          </p>
        </div>
      </div>
    </div>
  );
};

export default ScenarioComparison;
