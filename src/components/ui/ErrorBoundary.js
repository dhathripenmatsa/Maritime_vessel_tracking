import React, { Component } from 'react';
import './UIStyles.css';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { 
      hasError: false,
      error: null,
      errorInfo: null
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    this.setState({
      error: error,
      errorInfo: errorInfo
    });
    
    // Log error to your error tracking service
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ 
      hasError: false,
      error: null,
      errorInfo: null 
    });
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-content">
            <div className="error-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <h2>Something went wrong</h2>
            <p>We're sorry, but there was an error loading this component.</p>
            
            {this.props.fallback ? (
              this.props.fallback
            ) : (
              <div className="error-details">
                <details>
                  <summary>Error Details</summary>
                  <pre>{this.state.error && this.state.error.toString()}</pre>
                  <pre>{this.state.errorInfo && this.state.errorInfo.componentStack}</pre>
                </details>
              </div>
            )}

            <div className="error-actions">
              <button onClick={this.handleReset} className="error-btn primary">
                <i className="fas fa-redo"></i> Try Again
              </button>
              <button onClick={this.handleReload} className="error-btn secondary">
                <i className="fas fa-sync-alt"></i> Reload Page
              </button>
              {this.props.onHome && (
                <button onClick={this.props.onHome} className="error-btn">
                  <i className="fas fa-home"></i> Go Home
                </button>
              )}
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;