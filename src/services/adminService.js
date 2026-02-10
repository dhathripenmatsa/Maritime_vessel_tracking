import api from './api';

class AdminService {
  // API Monitoring
  async getApiStatus() {
    try {
      const response = await api.get('/admin/api-status');
      return response.data;
    } catch (error) {
      console.error('Error fetching API status:', error);
      throw error;
    }
  }

  async getApiMetrics(timeRange = '24h') {
    try {
      const response = await api.get('/admin/api-metrics', {
        params: { range: timeRange }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching API metrics:', error);
      throw error;
    }
  }

  // Logs
  async getLogs(page = 1, limit = 50, filters = {}) {
    try {
      const response = await api.get('/admin/logs', {
        params: { page, limit, ...filters }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching logs:', error);
      throw error;
    }
  }

  async searchLogs(query, level = null) {
    try {
      const response = await api.get('/admin/logs/search', {
        params: { q: query, level }
      });
      return response.data;
    } catch (error) {
      console.error('Error searching logs:', error);
      throw error;
    }
  }

  async clearLogs(daysToKeep = 30) {
    try {
      const response = await api.delete('/admin/logs', {
        params: { keep_days: daysToKeep }
      });
      return response.data;
    } catch (error) {
      console.error('Error clearing logs:', error);
      throw error;
    }
  }

  // System Info
  async getSystemInfo() {
    try {
      const response = await api.get('/admin/system-info');
      return response.data;
    } catch (error) {
      console.error('Error fetching system info:', error);
      throw error;
    }
  }

  // User Management
  async getUsers() {
    try {
      const response = await api.get('/admin/users');
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async updateUser(userId, data) {
    try {
      const response = await api.put(`/admin/users/${userId}`, data);
      return response.data;
    } catch (error) {
      console.error('Error updating user:', error);
      throw error;
    }
  }

  // Data Export
  async exportData(type, format, filters = {}) {
    try {
      const response = await api.post('/admin/export', {
        type,
        format,
        filters
      });
      return response.data;
    } catch (error) {
      console.error('Error exporting data:', error);
      throw error;
    }
  }

  // Cache Management
  async clearCache() {
    try {
      const response = await api.delete('/admin/cache');
      return response.data;
    } catch (error) {
      console.error('Error clearing cache:', error);
      throw error;
    }
  }

  // Health Check
  async healthCheck() {
    try {
      const response = await api.get('/admin/health');
      return response.data;
    } catch (error) {
      console.error('Error performing health check:', error);
      throw error;
    }
  }
}

export default new AdminService();