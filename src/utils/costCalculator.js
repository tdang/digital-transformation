export const calculateTotalCost = (formData) => {
  const timeline = parseFloat(formData.timeline) || 12;

  // Personnel Costs (annual salaries prorated for timeline)
  const pmCost = (parseFloat(formData.projectManagers) || 0) *
                 (parseFloat(formData.pmSalary) || 0) *
                 (timeline / 12);

  const techCost = (parseFloat(formData.technicalStaff) || 0) *
                   (parseFloat(formData.techSalary) || 0) *
                   (timeline / 12);

  const supportCost = (parseFloat(formData.supportStaff) || 0) *
                      (parseFloat(formData.supportSalary) || 0) *
                      (timeline / 12);

  const consultantCost = (parseFloat(formData.consultants) || 0) *
                         (parseFloat(formData.consultantRate) || 0) *
                         (parseFloat(formData.consultantHours) || 0);

  const totalPersonnelCost = pmCost + techCost + supportCost + consultantCost;

  // Infrastructure Costs (one-time)
  const hardwareCost = parseFloat(formData.hardware) || 0;
  const softwareCost = parseFloat(formData.software) || 0;
  const networkingCost = parseFloat(formData.networking) || 0;
  const facilitiesCost = parseFloat(formData.facilities) || 0;

  // Cloud services are monthly, multiply by timeline
  const cloudCost = (parseFloat(formData.cloudServices) || 0) * timeline;

  const totalInfrastructureCost = hardwareCost + softwareCost + cloudCost +
                                   networkingCost + facilitiesCost;

  // Implementation Costs (one-time)
  const trainingCost = parseFloat(formData.training) || 0;
  const marketingCost = parseFloat(formData.marketing) || 0;
  const legalCost = parseFloat(formData.legal) || 0;
  const complianceCost = parseFloat(formData.compliance) || 0;

  const totalImplementationCost = trainingCost + marketingCost +
                                   legalCost + complianceCost;

  // Operational Costs (monthly, multiply by timeline)
  const maintenanceCost = (parseFloat(formData.maintenance) || 0) * timeline;
  const supportServicesCost = (parseFloat(formData.support) || 0) * timeline;
  const utilitiesCost = (parseFloat(formData.utilities) || 0) * timeline;

  const totalOperationalCost = maintenanceCost + supportServicesCost + utilitiesCost;

  // Subtotal before adjustments
  const subtotal = totalPersonnelCost + totalInfrastructureCost +
                   totalImplementationCost + totalOperationalCost;

  // Apply contingency and overhead
  const contingencyPercent = parseFloat(formData.contingency) || 0;
  const overheadPercent = parseFloat(formData.overhead) || 0;

  const contingencyAmount = subtotal * (contingencyPercent / 100);
  const overheadAmount = subtotal * (overheadPercent / 100);

  const totalCost = subtotal + contingencyAmount + overheadAmount;

  // Cost per month (for comparison)
  const monthlyAverage = totalCost / timeline;

  // Calculate breakdown percentages
  const personnelPercentage = (totalPersonnelCost / subtotal) * 100 || 0;
  const infrastructurePercentage = (totalInfrastructureCost / subtotal) * 100 || 0;
  const implementationPercentage = (totalImplementationCost / subtotal) * 100 || 0;
  const operationalPercentage = (totalOperationalCost / subtotal) * 100 || 0;

  return {
    ...formData,
    timeline,

    // Detailed cost breakdowns
    personnelCosts: {
      projectManagers: pmCost,
      technicalStaff: techCost,
      supportStaff: supportCost,
      consultants: consultantCost,
      total: totalPersonnelCost
    },

    infrastructureCosts: {
      hardware: hardwareCost,
      software: softwareCost,
      cloud: cloudCost,
      networking: networkingCost,
      facilities: facilitiesCost,
      total: totalInfrastructureCost
    },

    implementationCosts: {
      training: trainingCost,
      marketing: marketingCost,
      legal: legalCost,
      compliance: complianceCost,
      total: totalImplementationCost
    },

    operationalCosts: {
      maintenance: maintenanceCost,
      support: supportServicesCost,
      utilities: utilitiesCost,
      total: totalOperationalCost
    },

    // Summary
    subtotal,
    contingencyAmount,
    overheadAmount,
    totalCost,
    monthlyAverage,

    // Percentages for charts
    breakdown: {
      personnel: totalPersonnelCost,
      infrastructure: totalInfrastructureCost,
      implementation: totalImplementationCost,
      operational: totalOperationalCost,
      contingency: contingencyAmount,
      overhead: overheadAmount
    },

    percentages: {
      personnel: personnelPercentage,
      infrastructure: infrastructurePercentage,
      implementation: implementationPercentage,
      operational: operationalPercentage
    }
  };
};

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatPercent = (value) => {
  return `${value.toFixed(1)}%`;
};
