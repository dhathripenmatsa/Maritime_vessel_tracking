import React from 'react';
import { useNavigate } from 'react-router-dom';
import AdminPanel from '../components/admin/AdminPanel';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import './AdminPanelPage.css';

const AdminPanelPage = () => {
  const navigate = useNavigate();

  // Check if user is admin (you should implement proper authentication)
  const isAdmin = true; // Replace with actual auth check

  if (!isAdmin) {
    return (
      <div className="admin-access-denied">
        <div className="access-denied-content">
          <i className="fas fa-lock"></i>
          <h2>Access Denied</h2>
          <p>You don't have permission to access the admin panel.</p>
          <button onClick={() => navigate('/')} className="back-btn">
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <div className="admin-page">
        <AdminPanel />
      </div>
    </ErrorBoundary>
  );
};

export default AdminPanelPage;