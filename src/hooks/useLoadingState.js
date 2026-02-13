import { useState, useCallback } from 'react';

const useLoadingState = (initialState = false) => {
  const [isLoading, setIsLoading] = useState(initialState);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const startLoading = useCallback(() => {
    setIsLoading(true);
    setError(null);
    setSuccess(false);
  }, []);

  const stopLoading = useCallback(() => {
    setIsLoading(false);
  }, []);

  const setLoadingError = useCallback((errorMessage) => {
    setIsLoading(false);
    setError(errorMessage);
    setSuccess(false);
  }, []);

  const setLoadingSuccess = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setSuccess(true);
    
    // Auto-clear success after 3 seconds
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  }, []);

  const reset = useCallback(() => {
    setIsLoading(false);
    setError(null);
    setSuccess(false);
  }, []);

  return {
    isLoading,
    error,
    success,
    startLoading,
    stopLoading,
    setLoadingError,
    setLoadingSuccess,
    reset
  };
};

export default useLoadingState;