export const breakpoints = {
  mobile: 768,
  tablet: 1024,
  desktop: 1200
};

export const isMobile = () => {
  return window.innerWidth < breakpoints.mobile;
};

export const isTablet = () => {
  return window.innerWidth >= breakpoints.mobile && window.innerWidth < breakpoints.tablet;
};

export const isDesktop = () => {
  return window.innerWidth >= breakpoints.tablet;
};

export const getDeviceType = () => {
  if (isMobile()) return 'mobile';
  if (isTablet()) return 'tablet';
  return 'desktop';
};

export const getResponsiveValue = (values) => {
  const device = getDeviceType();
  return values[device] || values.default || values.desktop;
};

export const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};