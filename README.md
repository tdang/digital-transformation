# DEAP Policy Costing Tool

A comprehensive web-based application for policy makers to estimate and analyze costs for Digital Economy Action Plan (DEAP) initiatives.

## Overview

The DEAP Policy Costing Tool helps government officials and policy makers:
- Estimate comprehensive costs for digital economy policy initiatives
- Compare multiple policy scenarios side-by-side
- Visualize cost breakdowns with interactive charts
- Export detailed reports in PDF and CSV formats
- Make data-driven decisions about policy implementation

## Features

### Cost Categories

The tool supports detailed cost estimation across multiple categories:

#### Personnel Costs
- Project Managers
- Technical Staff
- Support Staff
- External Consultants (hourly-based)

#### Infrastructure Costs
- Hardware equipment
- Software licenses
- Cloud services (monthly recurring)
- Networking equipment
- Facilities and physical space

#### Implementation Costs
- Training and education programs
- Marketing and communication
- Legal and regulatory compliance
- Audit and compliance activities

#### Operational Costs
- Ongoing maintenance
- Support services
- Utilities and facilities management

#### Additional Factors
- Contingency buffer (percentage-based)
- Overhead and administrative costs (percentage-based)

### Core Capabilities

1. **Interactive Cost Estimation**
   - User-friendly form interface
   - Real-time cost calculations
   - Customizable timeline (1-120 months)

2. **Visual Analytics**
   - Pie charts showing cost distribution
   - Bar charts for category comparisons
   - Color-coded cost breakdown cards

3. **Scenario Comparison**
   - Save multiple policy scenarios
   - Side-by-side comparison tables
   - Statistical analysis (min, max, average)
   - Visual comparison charts

4. **Export & Reporting**
   - PDF reports with detailed breakdowns
   - CSV exports for spreadsheet analysis
   - Batch export of all scenarios

## Installation

### Prerequisites
- Node.js 16+ and npm

### Setup Instructions

1. Clone the repository:
```bash
git clone <repository-url>
cd digital-transformation
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## Usage Guide

### Creating a Policy Scenario

1. **Basic Information**
   - Enter a descriptive policy name
   - Add a brief description
   - Set the timeline in months

2. **Personnel Costs**
   - Specify number of staff needed in each category
   - Enter annual salaries or hourly rates
   - System calculates prorated costs based on timeline

3. **Infrastructure Costs**
   - Enter one-time costs (hardware, software licenses)
   - Specify monthly recurring costs (cloud services)
   - System multiplies monthly costs by timeline

4. **Implementation Costs**
   - Add one-time implementation expenses
   - Include training, marketing, legal fees

5. **Operational Costs**
   - Enter monthly ongoing costs
   - System calculates total over timeline

6. **Additional Factors**
   - Set contingency percentage (buffer for uncertainties)
   - Set overhead percentage (administrative costs)

7. Click **Calculate Costs** to generate the full cost analysis

### Viewing Results

After calculation, you'll see:
- **Total Cost Summary**: Overall cost, timeline, and monthly average
- **Category Breakdown**: Detailed costs by category with subcategories
- **Visual Charts**: Pie chart (distribution) and bar chart (amounts)
- **Cost Metrics**: Quick reference cards for major categories

### Comparing Scenarios

1. Create multiple policy scenarios
2. All scenarios are automatically saved
3. View the **Scenario Comparison** section with:
   - Summary statistics (min, max, average)
   - Stacked bar chart comparing all scenarios
   - Detailed comparison table
   - Cost variance analysis

### Exporting Reports

- **Export to PDF**: Comprehensive report with all cost details
- **Export to CSV**: Spreadsheet-compatible format for further analysis
- **Export All Scenarios**: CSV file comparing all saved scenarios

## Technical Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **PDF Generation**: jsPDF with autoTable
- **Language**: JavaScript (ES6+)

## Project Structure

```
digital-transformation/
├── src/
│   ├── components/
│   │   ├── PolicyForm.jsx          # Main input form
│   │   ├── CostSummary.jsx         # Cost breakdown display
│   │   ├── CostCharts.jsx          # Visual charts
│   │   ├── ScenarioComparison.jsx  # Multi-scenario analysis
│   │   └── ExportButtons.jsx       # PDF/CSV export
│   ├── utils/
│   │   └── costCalculator.js       # Cost calculation engine
│   ├── App.jsx                     # Main application
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Cost Calculation Methodology

### Personnel Costs
- Annual salaries are prorated based on timeline
- Formula: `(number of staff) × (annual salary) × (timeline / 12)`
- Consultants: `(number) × (hourly rate) × (total hours)`

### Infrastructure Costs
- One-time costs: Direct addition
- Monthly recurring: `(monthly cost) × (timeline in months)`

### Additional Costs
- Contingency: `subtotal × (contingency % / 100)`
- Overhead: `subtotal × (overhead % / 100)`
- Total: `subtotal + contingency + overhead`

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment to any static hosting service.

## Use Cases

1. **Digital Infrastructure Projects**
   - Broadband expansion initiatives
   - Smart city implementations
   - Government digital services

2. **Skills Development Programs**
   - Digital literacy training
   - Tech workforce development
   - Public sector digital transformation

3. **Innovation Initiatives**
   - Startup incubator programs
   - Digital innovation hubs
   - Research and development grants

4. **Regulatory Frameworks**
   - Data protection implementation
   - Cybersecurity standards
   - Digital governance systems

## Best Practices

1. **Accurate Estimates**: Use real market rates for salaries and costs
2. **Appropriate Contingency**: 10-20% is standard for most projects
3. **Timeline Realism**: Consider implementation complexity
4. **Scenario Planning**: Create optimistic, realistic, and conservative scenarios
5. **Regular Updates**: Revisit costs as project details become clearer

## Support and Contribution

For issues, questions, or contributions, please contact the DEAP policy team.

## License

This tool is provided for government policy analysis purposes as part of the Digital Economy Action Plan.

---

**Version**: 1.0.0
**Last Updated**: 2025
**Maintained by**: Digital Economy Action Plan Team
