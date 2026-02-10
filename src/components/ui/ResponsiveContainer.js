import React from 'react';
import useResponsive from '../../hooks/useResponsive';
import './UIStyles.css';

const ResponsiveContainer = ({ children, breakpoints = {} }) => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  const getContainerClass = () => {
    if (isMobile) return breakpoints.mobile || 'mobile-container';
    if (isTablet) return breakpoints.tablet || 'tablet-container';
    return breakpoints.desktop || 'desktop-container';
  };

  return (
    <div className={`responsive-container ${getContainerClass()}`}>
      {children}
    </div>
  );
};

export const ResponsiveGrid = ({ children, columns = { mobile: 1, tablet: 2, desktop: 3 } }) => {
  const { isMobile, isTablet } = useResponsive();
  
  const getGridColumns = () => {
    if (isMobile) return columns.mobile;
    if (isTablet) return columns.tablet;
    return columns.desktop;
  };

  return (
    <div 
      className="responsive-grid"
      style={{ 
        gridTemplateColumns: `repeat(${getGridColumns()}, 1fr)` 
      }}
    >
      {children}
    </div>
  );
};

export const ResponsiveHide = ({ children, hideOn = [] }) => {
  const { isMobile, isTablet, isDesktop } = useResponsive();
  
  const shouldHide = () => {
    if (hideOn.includes('mobile') && isMobile) return true;
    if (hideOn.includes('tablet') && isTablet) return true;
    if (hideOn.includes('desktop') && isDesktop) return true;
    return false;
  };

  if (shouldHide()) return null;
  return children;
};

export default ResponsiveContainer;