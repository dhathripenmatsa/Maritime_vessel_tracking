// Add this function to your existing useReplay hook
const exportReplayData = useCallback(async (format = 'json') => {
  setIsLoading(true);
  try {
    const data = {
      selectedVessels,
      historicalData,
      timeRange,
      exportTime: new Date().toISOString()
    };
    
    if (format === 'json') {
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `replay-data-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
    
    return data;
  } catch (error) {
    console.error('Export failed:', error);
    throw error;
  } finally {
    setIsLoading(false);
  }
}, [selectedVessels, historicalData, timeRange]);

// Add this to your return statement:
return {
  // ... existing state and controls
  exportReplayData,
};