import React from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { formatCurrency } from '../utils/costCalculator';

const ExportButtons = ({ policy, policies }) => {
  const exportToCSV = () => {
    if (!policy) return;

    // Prepare CSV data
    const headers = ['Category', 'Subcategory', 'Amount'];
    const rows = [
      // Basic info
      ['Policy Name', policy.name, ''],
      ['Description', policy.description, ''],
      ['Timeline', `${policy.timeline} months`, ''],
      ['', '', ''],

      // Personnel
      ['Personnel', 'Project Managers', policy.personnelCosts.projectManagers],
      ['Personnel', 'Technical Staff', policy.personnelCosts.technicalStaff],
      ['Personnel', 'Support Staff', policy.personnelCosts.supportStaff],
      ['Personnel', 'Consultants', policy.personnelCosts.consultants],
      ['Personnel', 'Total', policy.personnelCosts.total],
      ['', '', ''],

      // Infrastructure
      ['Infrastructure', 'Hardware', policy.infrastructureCosts.hardware],
      ['Infrastructure', 'Software', policy.infrastructureCosts.software],
      ['Infrastructure', 'Cloud Services', policy.infrastructureCosts.cloud],
      ['Infrastructure', 'Networking', policy.infrastructureCosts.networking],
      ['Infrastructure', 'Facilities', policy.infrastructureCosts.facilities],
      ['Infrastructure', 'Total', policy.infrastructureCosts.total],
      ['', '', ''],

      // Implementation
      ['Implementation', 'Training', policy.implementationCosts.training],
      ['Implementation', 'Marketing', policy.implementationCosts.marketing],
      ['Implementation', 'Legal', policy.implementationCosts.legal],
      ['Implementation', 'Compliance', policy.implementationCosts.compliance],
      ['Implementation', 'Total', policy.implementationCosts.total],
      ['', '', ''],

      // Operational
      ['Operational', 'Maintenance', policy.operationalCosts.maintenance],
      ['Operational', 'Support Services', policy.operationalCosts.support],
      ['Operational', 'Utilities', policy.operationalCosts.utilities],
      ['Operational', 'Total', policy.operationalCosts.total],
      ['', '', ''],

      // Summary
      ['Summary', 'Subtotal', policy.subtotal],
      ['Summary', `Contingency (${policy.contingency}%)`, policy.contingencyAmount],
      ['Summary', `Overhead (${policy.overhead}%)`, policy.overheadAmount],
      ['Summary', 'TOTAL COST', policy.totalCost],
      ['Summary', 'Average Monthly Cost', policy.monthlyAverage]
    ];

    // Convert to CSV
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${policy.name.replace(/[^a-z0-9]/gi, '_')}_costing.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportToPDF = () => {
    if (!policy) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();

    // Title
    doc.setFontSize(18);
    doc.text('DEAP Policy Costing Report', pageWidth / 2, 20, { align: 'center' });

    // Policy details
    doc.setFontSize(14);
    doc.text(policy.name, 20, 35);

    doc.setFontSize(10);
    if (policy.description) {
      const descLines = doc.splitTextToSize(policy.description, pageWidth - 40);
      doc.text(descLines, 20, 45);
    }

    // Summary box
    doc.setFillColor(59, 130, 246);
    doc.rect(20, 60, pageWidth - 40, 30, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(12);
    doc.text('Total Cost:', 25, 70);
    doc.setFontSize(16);
    doc.text(formatCurrency(policy.totalCost), 25, 80);
    doc.setFontSize(10);
    doc.text(`Timeline: ${policy.timeline} months`, pageWidth - 80, 70);
    doc.text(`Monthly Average: ${formatCurrency(policy.monthlyAverage)}`, pageWidth - 80, 80);

    doc.setTextColor(0, 0, 0);

    // Cost breakdown table
    let yPosition = 100;

    doc.setFontSize(12);
    doc.text('Cost Breakdown', 20, yPosition);
    yPosition += 5;

    const breakdownData = [
      ['Personnel', formatCurrency(policy.breakdown.personnel)],
      ['Infrastructure', formatCurrency(policy.breakdown.infrastructure)],
      ['Implementation', formatCurrency(policy.breakdown.implementation)],
      ['Operational', formatCurrency(policy.breakdown.operational)],
      ['Contingency', formatCurrency(policy.breakdown.contingency)],
      ['Overhead', formatCurrency(policy.breakdown.overhead)]
    ];

    doc.autoTable({
      startY: yPosition,
      head: [['Category', 'Amount']],
      body: breakdownData,
      theme: 'striped',
      headStyles: { fillColor: [59, 130, 246] }
    });

    yPosition = doc.lastAutoTable.finalY + 10;

    // Detailed breakdown
    doc.setFontSize(12);
    doc.text('Detailed Breakdown', 20, yPosition);
    yPosition += 5;

    const detailedData = [
      // Personnel
      { category: 'Personnel', item: 'Project Managers', amount: policy.personnelCosts.projectManagers },
      { category: '', item: 'Technical Staff', amount: policy.personnelCosts.technicalStaff },
      { category: '', item: 'Support Staff', amount: policy.personnelCosts.supportStaff },
      { category: '', item: 'Consultants', amount: policy.personnelCosts.consultants },

      // Infrastructure
      { category: 'Infrastructure', item: 'Hardware', amount: policy.infrastructureCosts.hardware },
      { category: '', item: 'Software', amount: policy.infrastructureCosts.software },
      { category: '', item: 'Cloud Services', amount: policy.infrastructureCosts.cloud },
      { category: '', item: 'Networking', amount: policy.infrastructureCosts.networking },
      { category: '', item: 'Facilities', amount: policy.infrastructureCosts.facilities },

      // Implementation
      { category: 'Implementation', item: 'Training', amount: policy.implementationCosts.training },
      { category: '', item: 'Marketing', amount: policy.implementationCosts.marketing },
      { category: '', item: 'Legal', amount: policy.implementationCosts.legal },
      { category: '', item: 'Compliance', amount: policy.implementationCosts.compliance },

      // Operational
      { category: 'Operational', item: 'Maintenance', amount: policy.operationalCosts.maintenance },
      { category: '', item: 'Support Services', amount: policy.operationalCosts.support },
      { category: '', item: 'Utilities', amount: policy.operationalCosts.utilities }
    ].filter(row => row.amount > 0);

    doc.autoTable({
      startY: yPosition,
      head: [['Category', 'Item', 'Amount']],
      body: detailedData.map(row => [row.category, row.item, formatCurrency(row.amount)]),
      theme: 'grid',
      headStyles: { fillColor: [59, 130, 246] }
    });

    // Footer
    const footerY = doc.internal.pageSize.getHeight() - 20;
    doc.setFontSize(8);
    doc.setTextColor(128, 128, 128);
    doc.text('DEAP Policy Costing Tool - Digital Economy Action Plan', pageWidth / 2, footerY, { align: 'center' });
    doc.text(`Generated on ${new Date().toLocaleDateString()}`, pageWidth / 2, footerY + 5, { align: 'center' });

    // Save
    doc.save(`${policy.name.replace(/[^a-z0-9]/gi, '_')}_costing.pdf`);
  };

  const exportAllToCSV = () => {
    if (!policies || policies.length === 0) return;

    const headers = ['Policy Name', 'Timeline (months)', 'Personnel', 'Infrastructure',
                    'Implementation', 'Operational', 'Contingency', 'Overhead', 'Total Cost'];

    const rows = policies.map(p => [
      p.name,
      p.timeline,
      p.breakdown.personnel,
      p.breakdown.infrastructure,
      p.breakdown.implementation,
      p.breakdown.operational,
      p.breakdown.contingency,
      p.breakdown.overhead,
      p.totalCost
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'all_policies_comparison.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Export Reports
      </h3>

      <div className="flex flex-wrap gap-3">
        <button
          onClick={exportToPDF}
          disabled={!policy}
          className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Export to PDF
        </button>

        <button
          onClick={exportToCSV}
          disabled={!policy}
          className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export to CSV
        </button>

        {policies && policies.length > 1 && (
          <button
            onClick={exportAllToCSV}
            className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
            </svg>
            Export All Scenarios
          </button>
        )}
      </div>

      <p className="text-sm text-gray-600 mt-4">
        Export detailed cost reports for documentation and presentation purposes.
      </p>
    </div>
  );
};

export default ExportButtons;
