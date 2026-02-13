import api from './api';

class ExportService {
  async exportVessels(format = 'csv', filters = {}) {
    try {
      const response = await api.get('/export/vessels', {
        params: { format, ...filters },
        responseType: 'blob'
      });
      return this.downloadFile(response.data, `vessels_${Date.now()}.${format}`);
    } catch (error) {
      console.error('Error exporting vessels:', error);
      throw error;
    }
  }

  async exportPorts(format = 'csv', filters = {}) {
    try {
      const response = await api.get('/export/ports', {
        params: { format, ...filters },
        responseType: 'blob'
      });
      return this.downloadFile(response.data, `ports_${Date.now()}.${format}`);
    } catch (error) {
      console.error('Error exporting ports:', error);
      throw error;
    }
  }

  async exportAlerts(format = 'json', filters = {}) {
    try {
      const response = await api.get('/export/alerts', {
        params: { format, ...filters },
        responseType: 'blob'
      });
      return this.downloadFile(response.data, `alerts_${Date.now()}.${format}`);
    } catch (error) {
      console.error('Error exporting alerts:', error);
      throw error;
    }
  }

  async exportAnalytics(type, format = 'csv', filters = {}) {
    try {
      const response = await api.get('/export/analytics', {
        params: { type, format, ...filters },
        responseType: 'blob'
      });
      return this.downloadFile(response.data, `analytics_${type}_${Date.now()}.${format}`);
    } catch (error) {
      console.error('Error exporting analytics:', error);
      throw error;
    }
  }

  downloadFile(blob, filename) {
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    return filename;
  }

  // Generate report with multiple data types
  async generateReport(reportType, data, format = 'pdf') {
    try {
      const response = await api.post('/export/report', {
        report_type: reportType,
        data,
        format
      }, {
        responseType: 'blob'
      });
      
      return this.downloadFile(response.data, `${reportType}_report_${Date.now()}.${format}`);
    } catch (error) {
      console.error('Error generating report:', error);
      throw error;
    }
  }

  // Export to multiple formats
  exportToFormats(data, baseName) {
    const exports = {
      json: () => {
        const jsonStr = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        this.downloadFile(blob, `${baseName}.json`);
      },
      csv: () => {
        const csv = this.convertToCSV(data);
        const blob = new Blob([csv], { type: 'text/csv' });
        this.downloadFile(blob, `${baseName}.csv`);
      },
      excel: () => {
        // Implement Excel export using a library like xlsx
        console.log('Excel export would be implemented here');
      }
    };

    return exports;
  }

  convertToCSV(data) {
    if (!data || data.length === 0) return '';
    
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => 
          JSON.stringify(row[header] || '')
        ).join(',')
      )
    ];
    
    return csvRows.join('\n');
  }
}

export default new ExportService();