// ESIC Pune Enhanced Healthcare Dashboard JavaScript with Dynamic KPI Updates

// Load enhanced dashboard data from embedded fallback
function getDefaultData() {
  return {
    "network_kpis": {
      "total_footfall": 122421,
      "new_registrations": 29994,
      "check_ins": 94825,
      "prescriptions": 70175,
      "referrals": 5402,
      "certificates": 1078
    },
    "hospital_kpis": {
      "total_footfall": 7210,
      "new_registrations": 850,
      "check_ins": 7210,
      "prescriptions": 383,
      "referrals": 103,
      "certificates": 25
    },
    "facility_kpis": {
      "Alandi": {"total_footfall": 2832, "new_registrations": 1737, "check_ins": 1095, "prescriptions": 1537, "referrals": 34, "certificates": 76},
      "Baramati": {"total_footfall": 8006, "new_registrations": 2362, "check_ins": 5644, "prescriptions": 3762, "referrals": 979, "certificates": 1117},
      "Bhosari": {"total_footfall": 5500, "new_registrations": 419, "check_ins": 5081, "prescriptions": 4016, "referrals": 784, "certificates": 474},
      "Chakan": {"total_footfall": 9929, "new_registrations": 1832, "check_ins": 8097, "prescriptions": 5836, "referrals": 536, "certificates": 878},
      "Chinchwad": {"total_footfall": 13782, "new_registrations": 1412, "check_ins": 12370, "prescriptions": 6115, "referrals": 1560, "certificates": 23},
      "Daund": {"total_footfall": 1607, "new_registrations": 549, "check_ins": 1058, "prescriptions": 1345, "referrals": 316, "certificates": 125},
      "Hadapsar": {"total_footfall": 6728, "new_registrations": 748, "check_ins": 5980, "prescriptions": 5176, "referrals": 344, "certificates": 726},
      "Hinjewadi": {"total_footfall": 2686, "new_registrations": 318, "check_ins": 2368, "prescriptions": 1622, "referrals": 191, "certificates": 294},
      "Khed Shivapur": {"total_footfall": 6334, "new_registrations": 661, "check_ins": 5673, "prescriptions": 5915, "referrals": 687, "certificates": 224},
      "Kurkumbh": {"total_footfall": 5405, "new_registrations": 1265, "check_ins": 4140, "prescriptions": 1829, "referrals": 352, "certificates": 399},
      "Lonavala": {"total_footfall": 1793, "new_registrations": 656, "check_ins": 1137, "prescriptions": 1285, "referrals": 277, "certificates": 209},
      "Mulshi": {"total_footfall": 3169, "new_registrations": 940, "check_ins": 2229, "prescriptions": 1688, "referrals": 37, "certificates": 72},
      "Pirangut": {"total_footfall": 2341, "new_registrations": 212, "check_ins": 2129, "prescriptions": 1466, "referrals": 39, "certificates": 52},
      "Rajguru Nagar": {"total_footfall": 11035, "new_registrations": 9311, "check_ins": 1724, "prescriptions": 2032, "referrals": 36, "certificates": 102},
      "Ranjhangaon": {"total_footfall": 4456, "new_registrations": 700, "check_ins": 3756, "prescriptions": 2954, "referrals": 323, "certificates": 214},
      "Sanaswadi": {"total_footfall": 9790, "new_registrations": 1886, "check_ins": 7904, "prescriptions": 5589, "referrals": 964, "certificates": 173},
      "Saswad": {"total_footfall": 3565, "new_registrations": 754, "check_ins": 2811, "prescriptions": 2988, "referrals": 55, "certificates": 165},
      "Shirur": {"total_footfall": 1907, "new_registrations": 230, "check_ins": 1677, "prescriptions": 1255, "referrals": 46, "certificates": 76},
      "Talegaon": {"total_footfall": 8163, "new_registrations": 788, "check_ins": 7375, "prescriptions": 3891, "referrals": 1985, "certificates": 343},
      "Uruli Kanchan": {"total_footfall": 6681, "new_registrations": 1259, "check_ins": 5422, "prescriptions": 1659, "referrals": 332, "certificates": 324},
      "Wagholi": {"total_footfall": 3559, "new_registrations": 695, "check_ins": 2864, "prescriptions": 2261, "referrals": 341, "certificates": 253}
    },
    "facilities_list": [
      "All Facilities", "Alandi", "Baramati", "Bhosari", "Chakan", "Chinchwad", "Daund", 
      "Dhanwantari Hospital", "Hadapsar", "Hinjewadi", "Khed Shivapur", "Kurkumbh", 
      "Lonavala", "Mulshi", "Pirangut", "Rajguru Nagar", "Ranjhangaon", "Sanaswadi", 
      "Saswad", "Shirur", "Talegaon", "Uruli Kanchan", "Wagholi"
    ],
    "network_monthly_trends": {
      "months": ["April", "May", "June", "July", "August"],
      "footfall": [16178, 23150, 24832, 29486, 28775],
      "new_registrations": [3436, 7752, 7776, 5610, 5420],
      "check_ins": [14516, 15398, 17056, 23876, 23979],
      "prescriptions": [9330, 11425, 13464, 18207, 17749],
      "referrals": [1242, 928, 1259, 981, 992],
      "certificates": [212, 197, 261, 225, 183]
    },
    "top_5_performers": [
      {"rank": 1, "name": "Khed Shivapur", "footfall": 6334, "prescriptions": 5915, "performance_score": 19.3, "efficiency_ratio": 93.3},
      {"rank": 2, "name": "Hadapsar", "footfall": 6728, "prescriptions": 5176, "performance_score": 17.7, "efficiency_ratio": 77.0},
      {"rank": 3, "name": "Saswad", "footfall": 3565, "prescriptions": 2988, "performance_score": 17.5, "efficiency_ratio": 83.8},
      {"rank": 4, "name": "Bhosari", "footfall": 5500, "prescriptions": 4016, "performance_score": 17.3, "efficiency_ratio": 73.1},
      {"rank": 5, "name": "Ranjhangaon", "footfall": 4456, "prescriptions": 2954, "performance_score": 16.6, "efficiency_ratio": 66.3}
    ],
    "bottom_5_performers": [
      {"rank": 1, "name": "Shirur", "footfall": 1907, "prescriptions": 1255, "performance_score": 11.5, "efficiency_ratio": 65.8},
      {"rank": 2, "name": "Rajguru Nagar", "footfall": 11035, "prescriptions": 2032, "performance_score": 11.8, "efficiency_ratio": 18.4},
      {"rank": 3, "name": "Uruli Kanchan", "footfall": 6681, "prescriptions": 1659, "performance_score": 12.5, "efficiency_ratio": 24.8},
      {"rank": 4, "name": "Kurkumbh", "footfall": 5405, "prescriptions": 1829, "performance_score": 13.4, "efficiency_ratio": 33.8},
      {"rank": 5, "name": "Hinjewadi", "footfall": 2686, "prescriptions": 1622, "performance_score": 13.4, "efficiency_ratio": 60.4}
    ],
    "alerts_data": [
      {
        "type": "warning",
        "title": "Declining Footfall Alert",
        "message": "Patient footfall decreased by 15% in multiple dispensaries",
        "facilities": ["Shirur", "Hinjewadi", "Kurkumbh"],
        "action": "Review resource allocation and strengthen community outreach programs",
        "priority": "medium"
      },
      {
        "type": "critical",
        "title": "Low Outreach Performance",
        "message": "Below target camp attendance and registration rates detected",
        "facilities": ["Shirur", "Pirangut", "Lonavala"],
        "action": "Immediate review of community engagement strategies",
        "priority": "high"
      },
      {
        "type": "success",
        "title": "Outstanding Performance",
        "message": "Exceptional performance across multiple metrics",
        "facilities": ["Khed Shivapur", "Hadapsar", "Saswad"],
        "action": "Document best practices and implement network-wide",
        "priority": "low"
      },
      {
        "type": "info",
        "title": "High Referral Dependency",
        "message": "Above-average referral rates indicating potential service gaps",
        "facilities": ["Chinchwad", "Talegaon", "Baramati"],
        "action": "Strengthen specialist services and diagnostic capabilities",
        "priority": "low"
      }
    ]
  };
}

// Enhanced ESIC Dashboard Class
class ESICDashboard {
  constructor() {
    this.data = null;
    this.currentFilters = {
      city: 'pune',
      facilityType: 'all',
      facility: 'all',
      timePeriod: 'monthly',
      startDate: '2025-04-01',
      endDate: '2025-08-31'
    };
    this.charts = {};
    this.currentTheme = 'light';
    
    this.init();
  }

  async init() {
    console.log('Initializing Enhanced ESIC Dashboard...');
    this.data = getDefaultData();
    this.setupEventListeners();
    this.initializeTabs();
    this.initializeTheme();
    this.populateFilters();
    this.renderOverviewTab();
    this.initializeCharts();
    console.log('Dashboard initialized successfully');
  }

  setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.switchTab(e.target.dataset.tab);
      });
    });

    // Filter controls
    document.getElementById('facilitySelect').addEventListener('change', (e) => {
      this.currentFilters.facility = e.target.value;
      this.updateKPIs();
      this.updatePerformanceChart();
      this.updateMonthlyDataTable();
      this.toggleHospitalSection();
    });

    document.getElementById('applyFilters').addEventListener('click', () => {
      this.applyFilters();
    });

    // Theme toggle
    document.getElementById('themeToggle').addEventListener('click', () => {
      this.toggleTheme();
    });

    // Export functionality
    document.getElementById('exportMonthlyData').addEventListener('click', () => {
      this.exportCSV();
    });
  }

  initializeTabs() {
    // Ensure only overview tab is visible initially
    document.querySelectorAll('.tab-content').forEach(tab => {
      tab.classList.remove('active');
    });
    document.getElementById('overview').classList.add('active');
    
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    document.querySelector('[data-tab="overview"]').classList.add('active');
  }

  switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
      tab.classList.remove('active');
    });
    
    // Remove active class from all nav tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
      tab.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');
    
    // Initialize tab-specific content
    this.initializeTabContent(tabName);
  }

  initializeTabContent(tabName) {
    switch(tabName) {
      case 'performance':
        this.renderPerformanceAnalytics();
        break;
      case 'alerts':
        this.renderAlerts();
        break;
      case 'directory':
        this.renderFacilityDirectory();
        break;
    }
  }

  populateFilters() {
    if (!this.data || !this.data.facilities_list) {
      console.error('No facilities data available');
      return;
    }
    
    const facilitySelect = document.getElementById('facilitySelect');
    facilitySelect.innerHTML = '';
    
    this.data.facilities_list.forEach(facility => {
      const option = document.createElement('option');
      option.value = facility === 'All Facilities' ? 'all' : 
                   facility === 'Dhanwantari Hospital' ? 'hospital' : 
                   facility.toLowerCase().replace(/\s+/g, '_');
      option.textContent = facility;
      option.setAttribute('data-facility-name', facility);
      facilitySelect.appendChild(option);
    });
  }

  renderOverviewTab() {
    this.updateKPIs();
    this.updateMonthlyDataTable();
    this.toggleHospitalSection();
  }

  updateKPIs() {
    if (!this.data) {
      console.error('No data available for KPI updates');
      return;
    }

    let kpiData;
    const selectedFacility = this.currentFilters.facility;

    if (selectedFacility === 'all') {
      kpiData = this.data.network_kpis;
    } else if (selectedFacility === 'hospital') {
      kpiData = this.data.hospital_kpis;
    } else {
      // Get facility name from dropdown
      const facilitySelect = document.getElementById('facilitySelect');
      const selectedOption = facilitySelect.options[facilitySelect.selectedIndex];
      const facilityName = selectedOption.getAttribute('data-facility-name');
      
      if (facilityName && this.data.facility_kpis && this.data.facility_kpis[facilityName]) {
        kpiData = this.data.facility_kpis[facilityName];
      } else {
        kpiData = this.data.network_kpis;
      }
    }

    // Update KPI values with proper formatting
    if (kpiData) {
      document.getElementById('footfallValue').textContent = this.formatNumber(kpiData.total_footfall);
      document.getElementById('registrationsValue').textContent = this.formatNumber(kpiData.new_registrations);
      document.getElementById('checkinsValue').textContent = this.formatNumber(kpiData.check_ins);
      document.getElementById('prescriptionsValue').textContent = this.formatNumber(kpiData.prescriptions);
      document.getElementById('referralsValue').textContent = this.formatNumber(kpiData.referrals);
      document.getElementById('certificatesValue').textContent = this.formatNumber(kpiData.certificates);
    }

    console.log('KPIs updated for:', selectedFacility, kpiData);
  }

  updatePerformanceChart() {
    // Update chart data based on selected facility
    if (this.charts.performanceTrends) {
      this.charts.performanceTrends.destroy();
    }
    this.initializeCharts();
  }

  updateMonthlyDataTable() {
    if (!this.data || !this.data.network_monthly_trends) {
      console.error('No monthly trends data available');
      return;
    }

    const tbody = document.getElementById('monthlyDataBody');
    tbody.innerHTML = '';

    const trends = this.data.network_monthly_trends;
    
    for (let i = 0; i < trends.months.length; i++) {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${trends.months[i]}</td>
        <td>${this.formatNumber(trends.footfall[i])}</td>
        <td>${this.formatNumber(trends.new_registrations[i])}</td>
        <td>${this.formatNumber(trends.check_ins[i])}</td>
        <td>${this.formatNumber(trends.prescriptions[i])}</td>
        <td>${this.formatNumber(trends.referrals[i])}</td>
        <td>${this.formatNumber(trends.certificates[i])}</td>
      `;
      tbody.appendChild(row);
    }
  }

  toggleHospitalSection() {
    const hospitalSection = document.getElementById('hospitalDepartments');
    const selectedFacility = this.currentFilters.facility;
    
    if (selectedFacility === 'hospital') {
      hospitalSection.style.display = 'block';
    } else {
      hospitalSection.style.display = 'none';
    }
  }

  initializeCharts() {
    if (!this.data || !this.data.network_monthly_trends) {
      console.error('No chart data available');
      return;
    }

    const ctx = document.getElementById('performanceTrendsChart');
    if (!ctx) {
      console.error('Chart canvas not found');
      return;
    }

    const trends = this.data.network_monthly_trends;

    this.charts.performanceTrends = new Chart(ctx, {
      type: 'line',
      data: {
        labels: trends.months,
        datasets: [
          {
            label: 'Patient Footfall',
            data: trends.footfall,
            borderColor: '#2E86C1',
            backgroundColor: 'rgba(46, 134, 193, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'New Registrations',
            data: trends.new_registrations,
            borderColor: '#28B463',
            backgroundColor: 'rgba(40, 180, 99, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Check-ins',
            data: trends.check_ins,
            borderColor: '#F39C12',
            backgroundColor: 'rgba(243, 156, 18, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Prescriptions',
            data: trends.prescriptions,
            borderColor: '#8E44AD',
            backgroundColor: 'rgba(142, 68, 173, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Referrals',
            data: trends.referrals,
            borderColor: '#E74C3C',
            backgroundColor: 'rgba(231, 76, 60, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          },
          {
            label: 'Certificates',
            data: trends.certificates,
            borderColor: '#17A2B8',
            backgroundColor: 'rgba(23, 162, 184, 0.1)',
            tension: 0.4,
            pointRadius: 6,
            pointHoverRadius: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            callbacks: {
              title: function(context) {
                return context[0].label;
              },
              label: function(context) {
                return context.dataset.label + ': ' + context.parsed.y.toLocaleString();
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: function(value) {
                return value.toLocaleString();
              }
            }
          }
        },
        interaction: {
          mode: 'nearest',
          axis: 'x',
          intersect: false
        }
      }
    });
  }

  renderPerformanceAnalytics() {
    if (!this.data || !this.data.top_5_performers) return;

    // Render top performers
    const topTable = document.getElementById('topPerformersTable');
    topTable.innerHTML = '';
    
    this.data.top_5_performers.forEach(performer => {
      const row = document.createElement('div');
      row.className = 'performer-row';
      row.innerHTML = `
        <div class="rank">#${performer.rank}</div>
        <div class="name">${performer.name}</div>
        <div class="score">${performer.performance_score}</div>
        <div class="footfall">${this.formatNumber(performer.footfall)}</div>
      `;
      topTable.appendChild(row);
    });

    // Render bottom performers
    const bottomTable = document.getElementById('bottomPerformersTable');
    bottomTable.innerHTML = '';
    
    this.data.bottom_5_performers.forEach(performer => {
      const row = document.createElement('div');
      row.className = 'performer-row';
      row.innerHTML = `
        <div class="rank">#${performer.rank}</div>
        <div class="name">${performer.name}</div>
        <div class="score">${performer.performance_score}</div>
        <div class="footfall">${this.formatNumber(performer.footfall)}</div>
      `;
      bottomTable.appendChild(row);
    });
  }

  renderAlerts() {
    if (!this.data || !this.data.alerts_data) return;

    const alertsGrid = document.getElementById('alertsGrid');
    alertsGrid.innerHTML = '';

    this.data.alerts_data.forEach(alert => {
      const alertCard = document.createElement('div');
      alertCard.className = `alert-card alert-${alert.type}`;
      alertCard.innerHTML = `
        <div class="alert-header">
          <h3>${alert.title}</h3>
          <span class="alert-priority">${alert.priority}</span>
        </div>
        <div class="alert-message">${alert.message}</div>
        <div class="alert-facilities">
          <strong>Affected Facilities:</strong> ${alert.facilities.join(', ')}
        </div>
        <div class="alert-action">
          <strong>Action Required:</strong> ${alert.action}
        </div>
      `;
      alertsGrid.appendChild(alertCard);
    });
  }

  renderFacilityDirectory() {
    if (!this.data || !this.data.facilities_list) return;

    const directoryGrid = document.getElementById('directoryGrid');
    directoryGrid.innerHTML = '';

    // Filter out 'All Facilities' and 'Hospital' for directory
    const facilities = this.data.facilities_list.filter(f => 
      f !== 'All Facilities' && f !== 'Dhanwantari Hospital'
    );

    facilities.forEach(facility => {
      const facilityCard = document.createElement('div');
      facilityCard.className = 'facility-card';
      
      const facilityKPIs = this.data.facility_kpis?.[facility] || {};
      
      facilityCard.innerHTML = `
        <div class="facility-header">
          <h3>${facility}</h3>
          <span class="facility-type">Dispensary</span>
        </div>
        <div class="facility-stats">
          <div class="stat-item">
            <span class="stat-label">Footfall:</span>
            <span class="stat-value">${this.formatNumber(facilityKPIs.total_footfall || 0)}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Prescriptions:</span>
            <span class="stat-value">${this.formatNumber(facilityKPIs.prescriptions || 0)}</span>
          </div>
        </div>
      `;
      directoryGrid.appendChild(facilityCard);
    });
  }

  initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    
    // Check for saved theme preference
    const savedTheme = localStorage.getItem('dashboard-theme') || 'light';
    this.currentTheme = savedTheme;
    document.body.setAttribute('data-theme', this.currentTheme);
    
    themeIcon.textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
  }

  toggleTheme() {
    this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
    document.body.setAttribute('data-theme', this.currentTheme);
    document.getElementById('themeIcon').textContent = this.currentTheme === 'light' ? '🌙' : '☀️';
    localStorage.setItem('dashboard-theme', this.currentTheme);
  }

  applyFilters() {
    // Update filters from form inputs
    this.currentFilters.city = document.getElementById('citySelect').value;
    this.currentFilters.facilityType = document.getElementById('facilityTypeSelect').value;
    this.currentFilters.facility = document.getElementById('facilitySelect').value;
    this.currentFilters.timePeriod = document.getElementById('timePeriodSelect').value;
    this.currentFilters.startDate = document.getElementById('startDate').value;
    this.currentFilters.endDate = document.getElementById('endDate').value;

    // Show loading indicator
    this.showLoadingIndicator();

    // Update all data displays
    setTimeout(() => {
      this.updateKPIs();
      this.updatePerformanceChart();
      this.updateMonthlyDataTable();
      this.toggleHospitalSection();
      this.hideLoadingIndicator();
    }, 500);
  }

  showLoadingIndicator() {
    const button = document.getElementById('applyFilters');
    button.innerHTML = '🔄 Updating...';
    button.disabled = true;
  }

  hideLoadingIndicator() {
    const button = document.getElementById('applyFilters');
    button.innerHTML = '🔄 Apply Filters';
    button.disabled = false;
  }

  exportCSV() {
    if (!this.data || !this.data.network_monthly_trends) {
      alert('No data available to export');
      return;
    }

    const trends = this.data.network_monthly_trends;
    let csvContent = 'Month,Footfall,New Registrations,Check-ins,Prescriptions,Referrals,Certificates\n';
    
    for (let i = 0; i < trends.months.length; i++) {
      csvContent += `${trends.months[i]},${trends.footfall[i]},${trends.new_registrations[i]},${trends.check_ins[i]},${trends.prescriptions[i]},${trends.referrals[i]},${trends.certificates[i]}\n`;
    }

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'esic-pune-monthly-data.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  }

  formatNumber(num) {
    if (num === undefined || num === null) return '0';
    return num.toLocaleString();
  }
}

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.dashboard = new ESICDashboard();
});