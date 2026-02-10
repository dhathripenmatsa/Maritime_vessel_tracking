import React from 'react';
import RiskMetricsChart from '../charts/RiskMetricsChart';
import VesselActivityChart from '../charts/VesselActivityChart';
import './DashboardStyles.css';

const InsurerDashboard = () => {
  const insuranceStats = {
    totalPolicies: 245,
    activePolicies: 189,
    totalInsured: '4.2B',
    claimsThisMonth: 8,
    claimsAmount: '12.4M',
    avgRiskScore: 6.2,
    highRiskVessels: 23,
    safetyCompliance: 91
  };

  const riskCategories = [
    { category: 'Geopolitical', score: 7.8, trend: 'up' },
    { category: 'Weather', score: 6.5, trend: 'stable' },
    { category: 'Piracy', score: 4.2, trend: 'down' },
    { category: 'Navigation', score: 5.9, trend: 'up' },
    { category: 'Crew Safety', score: 8.1, trend: 'stable' },
    { category: 'Cargo', score: 5.3, trend: 'down' },
  ];

  const recentClaims = [
    { 
      vessel: 'MV Pacific Star', 
      type: 'Weather Damage', 
      amount: '$2.4M',
      status: 'pending',
      date: '2024-01-15'
    },
    { 
      vessel: 'MV Ocean King', 
      type: 'Collision', 
      amount: '$4.8M',
      status: 'approved',
      date: '2024-01-10'
    },
    { 
      vessel: 'MV Global Carrier', 
      type: 'Equipment Failure', 
      amount: '$1.2M',
      status: 'investigating',
      date: '2024-01-08'
    },
    { 
      vessel: 'MV Sea Explorer', 
      type: 'Cargo Damage', 
      amount: '$3.1M',
      status: 'denied',
      date: '2024-01-05'
    },
  ];

  const getRiskColor = (score) => {
    if (score >= 8) return '#e74c3c'; // High risk
    if (score >= 6) return '#f39c12'; // Medium risk
    return '#2ecc71'; // Low risk
  };

  const getTrendIcon = (trend) => {
    switch(trend) {
      case 'up': return 'fas fa-arrow-up trend-up';
      case 'down': return 'fas fa-arrow-down trend-down';
      default: return 'fas fa-minus trend-stable';
    }
  };

  const getClaimStatusColor = (status) => {
    switch(status) {
      case 'approved': return '#2ecc71';
      case 'pending': return '#f39c12';
      case 'investigating': return '#3498db';
      case 'denied': return '#e74c3c';
      default: return '#7f8c8d';
    }
  };

  return (
    <div className="dashboard insurer-dashboard">
      <div className="dashboard-header">
        <h1>Insurance Risk Dashboard</h1>
        <div className="date-range">
          <span>This Month • Jan 2024</span>
          <i className="fas fa-calendar-alt"></i>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card primary">
          <div className="stat-icon">
            <i className="fas fa-file-contract"></i>
          </div>
          <div className="stat-content">
            <h3>Total Policies</h3>
            <div className="stat-value">{insuranceStats.totalPolicies}</div>
            <div className="stat-change positive">+8 this month</div>
          </div>
        </div>

        <div className="stat-card success">
          <div className="stat-icon">
            <i className="fas fa-hand-holding-usd"></i>
          </div>
          <div className="stat-content">
            <h3>Total Insured</h3>
            <div className="stat-value">{insuranceStats.totalInsured}</div>
            <div className="stat-unit">USD</div>
          </div>
        </div>

        <div className="stat-card warning">
          <div className="stat-icon">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <div className="stat-content">
            <h3>Avg Risk Score</h3>
            <div className="stat-value">{insuranceStats.avgRiskScore}</div>
            <div className="stat-change negative">+0.3 vs last month</div>
          </div>
        </div>

        <div className="stat-card info">
          <div className="stat-icon">
            <i className="fas fa-balance-scale"></i>
          </div>
          <div className="stat-content">
            <h3>Claims Amount</h3>
            <div className="stat-value">{insuranceStats.claimsAmount}</div>
            <div className="stat-detail">
              <span>{insuranceStats.claimsThisMonth} claims</span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        <div className="chart-section">
          <RiskMetricsChart height={300} />
        </div>
        <div className="chart-section">
          <VesselActivityChart type="line" height={300} />
        </div>
      </div>

      <div className="content-grid">
        {/* Risk Categories */}
        <div className="content-section">
          <h2>Risk Category Analysis</h2>
          <div className="risk-categories">
            {riskCategories.map((category, index) => (
              <div key={index} className="risk-category-item">
                <div className="risk-category-header">
                  <span className="category-name">{category.category}</span>
                  <div className="trend-indicator">
                    <i className={getTrendIcon(category.trend)}></i>
                  </div>
                </div>
                <div className="risk-score">
                  <div 
                    className="score-bar"
                    style={{ 
                      width: `${(category.score / 10) * 100}%`,
                      backgroundColor: getRiskColor(category.score)
                    }}
                  ></div>
                  <span className="score-value">{category.score}/10</span>
                </div>
                <div className="risk-insights">
                  <span className="insight">
                    {category.trend === 'up' ? 'Increasing risk' : 
                     category.trend === 'down' ? 'Decreasing risk' : 'Stable'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Claims */}
        <div className="content-section">
          <h2>Recent Claims</h2>
          <div className="claims-list">
            {recentClaims.map((claim, index) => (
              <div key={index} className="claim-item">
                <div className="claim-icon">
                  <i className="fas fa-file-invoice-dollar"></i>
                </div>
                <div className="claim-content">
                  <div className="claim-header">
                    <h4>{claim.vessel}</h4>
                    <span 
                      className="claim-status"
                      style={{ color: getClaimStatusColor(claim.status) }}
                    >
                      {claim.status}
                    </span>
                  </div>
                  <p>{claim.type}</p>
                  <div className="claim-details">
                    <span className="claim-amount">{claim.amount}</span>
                    <span className="claim-date">{claim.date}</span>
                  </div>
                </div>
                <button className="claim-action">Review</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Safety Compliance */}
      <div className="content-section full-width">
        <h2>Safety Compliance Overview</h2>
        <div className="compliance-grid">
          <div className="compliance-metric">
            <div className="metric-label">Overall Compliance</div>
            <div className="metric-value-large">{insuranceStats.safetyCompliance}%</div>
            <div className="compliance-bar">
              <div 
                className="compliance-fill"
                style={{ width: `${insuranceStats.safetyCompliance}%` }}
              ></div>
            </div>
          </div>
          <div className="compliance-metric">
            <div className="metric-label">High Risk Vessels</div>
            <div className="metric-value-large">{insuranceStats.highRiskVessels}</div>
            <div className="metric-subtext">Require immediate attention</div>
          </div>
          <div className="compliance-metric">
            <div className="metric-label">Safety Audits</div>
            <div className="metric-value-large">87</div>
            <div className="metric-subtext">Completed this quarter</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InsurerDashboard;