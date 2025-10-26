import React, { useState } from 'react';
import PolicyForm from './components/PolicyForm';
import CostSummary from './components/CostSummary';
import CostCharts from './components/CostCharts';
import ScenarioComparison from './components/ScenarioComparison';
import ExportButtons from './components/ExportButtons';

function App() {
  const [policies, setPolicies] = useState([]);
  const [currentPolicy, setCurrentPolicy] = useState(null);

  const addPolicy = (policy) => {
    const newPolicy = {
      ...policy,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    setPolicies([...policies, newPolicy]);
    setCurrentPolicy(newPolicy);
  };

  const deletePolicy = (id) => {
    const updatedPolicies = policies.filter(p => p.id !== id);
    setPolicies(updatedPolicies);
    if (currentPolicy?.id === id) {
      setCurrentPolicy(updatedPolicies[0] || null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-primary-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold">DEAP Policy Costing Tool</h1>
          <p className="mt-2 text-primary-100">
            Digital Economy Action Plan - Policy Cost Estimation & Analysis
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Introduction */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Welcome to the DEAP Costing Tool
          </h2>
          <p className="text-gray-600">
            This tool helps policy makers estimate and compare costs for digital economy initiatives.
            Create policy scenarios, analyze cost breakdowns, and export detailed reports.
          </p>
        </div>

        {/* Policy Form */}
        <div className="mb-8">
          <PolicyForm onSubmit={addPolicy} />
        </div>

        {/* Results Section */}
        {currentPolicy && (
          <>
            <div className="mb-8">
              <CostSummary policy={currentPolicy} />
            </div>

            <div className="mb-8">
              <CostCharts policy={currentPolicy} />
            </div>

            <div className="mb-8">
              <ExportButtons policy={currentPolicy} policies={policies} />
            </div>
          </>
        )}

        {/* Scenario Comparison */}
        {policies.length > 1 && (
          <div className="mb-8">
            <ScenarioComparison
              policies={policies}
              onDelete={deletePolicy}
              onSelect={setCurrentPolicy}
              selectedId={currentPolicy?.id}
            />
          </div>
        )}

        {/* Saved Scenarios List */}
        {policies.length > 0 && (
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Saved Policy Scenarios ({policies.length})
            </h3>
            <div className="space-y-2">
              {policies.map((policy) => (
                <div
                  key={policy.id}
                  className={`flex items-center justify-between p-3 rounded border ${
                    currentPolicy?.id === policy.id
                      ? 'border-primary-500 bg-primary-50'
                      : 'border-gray-200 hover:bg-gray-50'
                  } cursor-pointer transition-colors`}
                  onClick={() => setCurrentPolicy(policy)}
                >
                  <div>
                    <h4 className="font-medium text-gray-900">{policy.name}</h4>
                    <p className="text-sm text-gray-500">{policy.description}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-lg font-bold text-primary-700">
                      ${policy.totalCost?.toLocaleString() || 0}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePolicy(policy.id);
                      }}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-gray-500 text-sm">
            DEAP Policy Costing Tool - Digital Economy Action Plan
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
