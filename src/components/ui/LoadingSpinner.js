import React from 'react';
import './UIStyles.css';

const LoadingSpinner = ({ size = 'medium', color = 'primary', text = 'Loading...', fullScreen = false }) => {
  const sizeMap = {
    small: '20px',
    medium: '40px',
    large: '60px',
    xlarge: '80px'
  };

  const colorMap = {
    primary: '#3498db',
    success: '#2ecc71',
    warning: '#f39c12',
    danger: '#e74c3c',
    light: '#ecf0f1',
    dark: '#2c3e50'
  };

  const spinnerStyle = {
    width: sizeMap[size] || sizeMap.medium,
    height: sizeMap[size] || sizeMap.medium,
    borderColor: colorMap[color] || colorMap.primary
  };

  if (fullScreen) {
    return (
      <div className="full-screen-spinner">
        <div className="spinner-container">
          <div className="spinner" style={spinnerStyle}></div>
          {text && <p className="spinner-text">{text}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="spinner-wrapper">
      <div className="spinner" style={spinnerStyle}></div>
      {text && <p className="spinner-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;