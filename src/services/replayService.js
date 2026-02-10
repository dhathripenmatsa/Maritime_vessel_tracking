// src/services/replayService.js
/**
 * Service for handling replay functionality
 */

const replayService = {
  // Mock data storage
  vesselData: [
    {
      id: 1,
      name: 'Ocean Voyager',
      mmsi: '123456789',
      positions: [
        { timestamp: '2024-01-15T10:00:00', lat: 1.2521, lng: 103.8198, speed: 12.5, course: 45 },
        { timestamp: '2024-01-15T10:15:00', lat: 1.3021, lng: 103.8698, speed: 13.2, course: 47 },
        { timestamp: '2024-01-15T10:30:00', lat: 1.3521, lng: 103.9198, speed: 12.8, course: 45 },
        { timestamp: '2024-01-15T10:45:00', lat: 1.4021, lng: 103.9698, speed: 12.1, course: 44 },
        { timestamp: '2024-01-15T11:00:00', lat: 1.4521, lng: 104.0198, speed: 11.5, course: 43 },
      ]
    },
    {
      id: 2,
      name: 'Maritime Express',
      mmsi: '987654321',
      positions: [
        { timestamp: '2024-01-15T10:00:00', lat: 1.2621, lng: 103.8198, speed: 8.2, course: 120 },
        { timestamp: '2024-01-15T10:15:00', lat: 1.2421, lng: 103.8398, speed: 8.5, course: 118 },
        { timestamp: '2024-01-15T10:30:00', lat: 1.2221, lng: 103.8598, speed: 8.3, course: 119 },
        { timestamp: '2024-01-15T10:45:00', lat: 1.2021, lng: 103.8798, speed: 7.9, course: 121 },
        { timestamp: '2024-01-15T11:00:00', lat: 1.1821, lng: 103.8998, speed: 7.5, course: 122 },
      ]
    }
  ],

  /**
   * Get all vessels with their replay data
   * @returns {Array} Array of vessel objects
   */
  getAllVessels: function() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(this.vesselData.map(vessel => ({
          id: vessel.id,
          name: vessel.name,
          mmsi: vessel.mmsi,
          currentPosition: vessel.positions[vessel.positions.length - 1]
        })));
      }, 500);
    });
  },

  /**
   * Get replay data for a specific vessel
   * @param {number} vesselId - ID of the vessel
   * @param {string} startTime - Start time for replay
   * @param {string} endTime - End time for replay
   * @returns {Promise} Promise with vessel replay data
   */
  getVesselReplayData: function(vesselId, startTime, endTime) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const vessel = this.vesselData.find(v => v.id === vesselId);
        if (vessel) {
          resolve({
            vesselInfo: {
              id: vessel.id,
              name: vessel.name,
              mmsi: vessel.mmsi
            },
            positions: vessel.positions
          });
        } else {
          resolve(null);
        }
      }, 500);
    });
  },

  /**
   * Get positions at a specific time
   * @param {string} timestamp - Target timestamp
   * @returns {Promise} Promise with vessel positions at that time
   */
  getPositionsAtTime: function(timestamp) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const positions = this.vesselData.map(vessel => {
          // Find closest position to timestamp
          const closest = vessel.positions.reduce((prev, curr) => {
            const prevDiff = Math.abs(new Date(prev.timestamp) - new Date(timestamp));
            const currDiff = Math.abs(new Date(curr.timestamp) - new Date(timestamp));
            return currDiff < prevDiff ? curr : prev;
          });
          return {
            vesselId: vessel.id,
            vesselName: vessel.name,
            ...closest
          };
        });
        resolve(positions);
      }, 300);
    });
  },

  /**
   * Export replay data for a vessel
   * @param {number} vesselId - ID of the vessel
   * @param {string} format - Export format ('json', 'csv', 'gpx')
   * @returns {Promise} Promise with export data
   */
  exportReplayData: function(vesselId, format = 'json') {
    return new Promise((resolve) => {
      setTimeout(() => {
        const vessel = this.vesselData.find(v => v.id === vesselId);
        if (!vessel) {
          resolve({ success: false, message: 'Vessel not found' });
          return;
        }

        let exportData;
        switch(format) {
          case 'json':
            exportData = JSON.stringify(vessel, null, 2);
            break;
          case 'csv':
            exportData = this.convertToCSV(vessel.positions);
            break;
          case 'gpx':
            exportData = this.convertToGPX(vessel);
            break;
          default:
            exportData = JSON.stringify(vessel, null, 2);
        }

        resolve({
          success: true,
          data: exportData,
          filename: `${vessel.name}_replay_${new Date().toISOString().split('T')[0]}.${format}`,
          format: format
        });
      }, 1000);
    });
  },

  /**
   * Convert positions array to CSV format
   * @param {Array} positions - Array of position objects
   * @returns {string} CSV string
   */
  convertToCSV: function(positions) {
    const headers = ['timestamp', 'latitude', 'longitude', 'speed', 'course'];
    const csvRows = [
      headers.join(','),
      ...positions.map(p => [
        p.timestamp,
        p.lat,
        p.lng,
        p.speed,
        p.course
      ].join(','))
    ];
    return csvRows.join('\n');
  },

  /**
   * Convert vessel data to GPX format
   * @param {Object} vessel - Vessel object with positions
   * @returns {string} GPX XML string
   */
  convertToGPX: function(vessel) {
    const waypoints = vessel.positions.map(p => `
    <trkpt lat="${p.lat}" lon="${p.lng}">
      <time>${p.timestamp}</time>
      <speed>${p.speed}</speed>
      <course>${p.course}</course>
    </trkpt>`).join('\n');

    return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Maritime Tracker">
  <trk>
    <name>${vessel.name} - Route Replay</name>
    <trkseg>
      ${waypoints}
    </trkseg>
  </trk>
</gpx>`;
  },

  /**
   * Analyze vessel route (mock function)
   * @param {number} vesselId - ID of the vessel
   * @returns {Promise} Promise with analysis results
   */
  analyzeRoute: function(vesselId) {
    return new Promise((resolve) => {
      setTimeout(() => {
        const vessel = this.vesselData.find(v => v.id === vesselId);
        if (!vessel) {
          resolve({ success: false, message: 'Vessel not found' });
          return;
        }

        const positions = vessel.positions;
        const totalDistance = this.calculateTotalDistance(positions);
        const averageSpeed = positions.reduce((sum, p) => sum + p.speed, 0) / positions.length;
        const maxSpeed = Math.max(...positions.map(p => p.speed));
        const minSpeed = Math.min(...positions.map(p => p.speed));

        resolve({
          success: true,
          analysis: {
            totalDistance: totalDistance,
            averageSpeed: averageSpeed.toFixed(2),
            maxSpeed: maxSpeed,
            minSpeed: minSpeed,
            timeRange: {
              start: positions[0].timestamp,
              end: positions[positions.length - 1].timestamp
            },
            positionCount: positions.length
          }
        });
      }, 800);
    });
  },

  /**
   * Calculate total distance from positions (naive implementation)
   * @param {Array} positions - Array of position objects
   * @returns {number} Total distance in nautical miles
   */
  calculateTotalDistance: function(positions) {
    let total = 0;
    for (let i = 1; i < positions.length; i++) {
      // Simple distance calculation (not accurate for real distances)
      const latDiff = Math.abs(positions[i].lat - positions[i-1].lat);
      const lngDiff = Math.abs(positions[i].lng - positions[i-1].lng);
      total += Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 60; // Convert to nautical miles
    }
    return total.toFixed(2);
  }
};

export default replayService;