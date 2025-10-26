import React from 'react';
import { formatCurrency, formatPercent } from '../utils/costCalculator';

const CostSummary = ({ policy }) => {
  if (!policy) return null;

  const categories = [
    {
      name: 'Personnel',
      total: policy.personnelCosts.total,
      percentage: policy.percentages.personnel,
      items: [
        { label: 'Project Managers', value: policy.personnelCosts.projectManagers },
        { label: 'Technical Staff', value: policy.personnelCosts.technicalStaff },
        { label: 'Support Staff', value: policy.personnelCosts.supportStaff },
        { label: 'Consultants', value: policy.personnelCosts.consultants }
      ]
    },
    {
      name: 'Infrastructure',
      total: policy.infrastructureCosts.total,
      percentage: policy.percentages.infrastructure,
      items: [
        { label: 'Hardware', value: policy.infrastructureCosts.hardware },
        { label: 'Software', value: policy.infrastructureCosts.software },
        { label: 'Cloud Services', value: policy.infrastructureCosts.cloud },
        { label: 'Networking', value: policy.infrastructureCosts.networking },
        { label: 'Facilities', value: policy.infrastructureCosts.facilities }
      ]
    },
    {
      name: 'Implementation',
      total: policy.implementationCosts.total,
      percentage: policy.percentages.implementation,
      items: [
        { label: 'Training', value: policy.implementationCosts.training },
        { label: 'Marketing', value: policy.implementationCosts.marketing },
        { label: 'Legal', value: policy.implementationCosts.legal },
        { label: 'Compliance', value: policy.implementationCosts.compliance }
      ]
    },
    {
      name: 'Operational',
      total: policy.operationalCosts.total,
      percentage: policy.percentages.operational,
      items: [
        { label: 'Maintenance', value: policy.operationalCosts.maintenance },
        { label: 'Support Services', value: policy.operationalCosts.support },
        { label: 'Utilities', value: policy.operationalCosts.utilities }
      ]
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {policy.name}
      </h2>
      {policy.description && (
        <p className="text-gray-600 mb-6">{policy.description}</p>
      )}

      {/* Total Cost Summary */}
      <div className="bg-primary-50 border-2 border-primary-200 rounded-lg p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Total Cost</h3>
            <p className="text-3xl font-bold text-primary-700">
              {formatCurrency(policy.totalCost)}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Timeline</h3>
            <p className="text-3xl font-bold text-primary-700">
              {policy.timeline} months
            </p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-600 mb-1">Average Monthly</h3>
            <p className="text-3xl font-bold text-primary-700">
              {formatCurrency(policy.monthlyAverage)}
            </p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown by Category */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Cost Breakdown by Category
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((category) => (
            <div key={category.name} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-gray-900">{category.name}</h4>
                <span className="text-sm text-gray-500">
                  {formatPercent(category.percentage)}
                </span>
              </div>

              <p className="text-2xl font-bold text-primary-600 mb-3">
                {formatCurrency(category.total)}
              </p>

              <div className="space-y-2">
                {category.items.filter(item => item.value > 0).map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.label}</span>
                    <span className="font-medium text-gray-900">
                      {formatCurrency(item.value)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Costs */}
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Cost Summary
        </h3>

        <div className="space-y-2">
          <div className="flex justify-between py-2">
            <span className="text-gray-700">Subtotal (Base Costs)</span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(policy.subtotal)}
            </span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-700">
              Contingency ({policy.contingency}%)
            </span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(policy.contingencyAmount)}
            </span>
          </div>

          <div className="flex justify-between py-2">
            <span className="text-gray-700">
              Overhead ({policy.overhead}%)
            </span>
            <span className="font-semibold text-gray-900">
              {formatCurrency(policy.overheadAmount)}
            </span>
          </div>

          <div className="flex justify-between py-3 border-t-2 border-gray-300 mt-2">
            <span className="text-lg font-bold text-gray-900">Total Cost</span>
            <span className="text-lg font-bold text-primary-700">
              {formatCurrency(policy.totalCost)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostSummary;
