# ESIC Pune Healthcare Dashboard

## Overview
A comprehensive healthcare monitoring dashboard for ESIC Pune's healthcare network, featuring 21 dispensaries and 1 hospital with dynamic KPI tracking and facility-specific analytics.

## Features

### Enhanced Overview Tab with Dynamic KPIs
- **6 Dynamic KPI Cards**: Patients Footfall, New Registrations, Total Check-ins, Total Prescriptions, Total Referrals, Total Certificates
- **Facility-Specific Updates**: KPIs change dynamically based on facility selection
- **Network-wide Metrics**: Shows aggregated data for all facilities when "All Facilities" is selected
- **Hospital Department View**: Conditional display of department utilization when hospital is selected

### Interactive Performance Analytics
- **Monthly Performance Trends**: Multi-line chart showing key metrics across 5 months (April-August 2025)
- **Top 5 & Bottom 5 Performers**: Rankings with performance scores and efficiency ratios
- **Real-time Data Updates**: Charts and tables refresh based on facility selection

### Global Filter System
- **Persistent Filters**: City, Facility Type, Facility Selection, Time Period, Date Range
- **Cross-tab Synchronization**: Filters persist across all dashboard tabs
- **Apply Button**: Manual trigger for data refresh with loading indicators

### Comprehensive Tabs
1. **Overview**: KPIs, trends, monthly data table, conditional hospital departments
2. **Analysis**: Comparative facility performance and trend analysis
3. **Facility Directory**: Searchable directory with efficiency methodology
4. **Performance Analytics**: Rankings and benchmarking with methodology
5. **Referral Analysis**: ESIC hospital referral metrics and success rates
6. **Alerts & Notifications**: Performance-based alerts with action items
7. **Outreach**: 5-month campaign analytics with search and filtering

### Technical Features
- **Responsive Design**: Mobile-optimized with touch-friendly interface
- **Theme Toggle**: Professional day/night mode switcher
- **Export Functionality**: CSV downloads for filtered data views
- **Government Compliance**: Professional color scheme and accessibility standards
- **Interactive Tooltips**: Detailed information on hover for all data points

## Data Coverage
- **122,421 total patient footfall** across 5 months
- **70,175 total prescriptions** with 57.3% network efficiency
- **21 dispensaries + 1 hospital** with comprehensive performance tracking
- **Real-time filtering** across all metrics and visualizations

## Key Performance Indicators

### Network Totals (All Facilities)
- Total Footfall: 122,421 patients
- New Registrations: 29,994
- Check-ins: 94,825
- Prescriptions: 70,175
- Referrals: 5,402
- Certificates: 1,078

### Top Performing Facilities
1. **Khed Shivapur**: Score 19.3, 93.3% efficiency
2. **Hadapsar**: Score 17.7, 77.0% efficiency  
3. **Saswad**: Score 17.5, 83.8% efficiency
4. **Bhosari**: Score 17.3, 73.1% efficiency
5. **Ranjhangaon**: Score 16.6, 66.3% efficiency

### Hospital Department Utilization
- **General Medicine**: 3,558 check-ins, 243 prescriptions
- **Orthopaedics**: 2,376 check-ins, 87 prescriptions
- **ENT**: 365 check-ins, 22 prescriptions
- **Eye (Ophthalmology)**: 518 check-ins
- **Gynaecology**: 393 check-ins, 29 prescriptions
- **Paediatrics**: 262 check-ins, 2 prescriptions

## Usage Instructions

### Getting Started
1. Open `index.html` in a web browser
2. Navigate using the top navigation tabs
3. Use global filters to customize data views
4. Click "Apply Filters" to refresh data across all tabs

### Facility Selection
- **All Facilities**: Shows network-wide aggregated data
- **Specific Dispensary**: Shows facility-specific metrics (e.g., Chinchwad: 13,782 footfall)
- **Dhanwantari Hospital**: Shows hospital data + department utilization section

### Data Export
- Click "Export CSV" buttons to download filtered data
- Supports monthly data, performance rankings, and facility-specific exports

### Theme Switching
- Use the moon/sun icon in the header to toggle between light and dark themes
- Theme preference is saved locally

## File Structure
```
├── index.html          # Main dashboard HTML
├── style.css           # Complete styling with design system
├── app.js              # Interactive JavaScript functionality
└── README.md           # This documentation
```

## Browser Compatibility
- Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
- Mobile responsive design
- Touch-friendly interface for tablets and smartphones

## Performance Features
- **Efficiency Methodology**: Advanced scoring system with 40% footfall, 50% prescription efficiency, 10% service diversity
- **Benchmarking System**: Excellent (>17.0), Good (14.0-17.0), Average (12.0-14.0), Needs Improvement (<12.0)
- **Alert System**: Dynamic performance alerts for declining footfall, low outreach, high referral dependency

## Footer Branding
"Copyright © DigiFacility Team – DPH_CoE"

This dashboard provides healthcare administrators with instant access to facility-specific insights, performance comparisons, and actionable alerts within a professional, government-compliant interface.