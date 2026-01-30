import React, { useEffect } from 'react';
import L from 'leaflet';
import { useSafetyData } from '../../hooks/useSafetyData';

const PiracyLayer = ({ mapRef }) => {
  const { piracyZones } = useSafetyData();

  useEffect(() => {
    if (!mapRef.current || piracyZones.length === 0) return;

    const map = mapRef.current;
    
    // Clear existing piracy layers
    const clearLayers = () => {
      map.eachLayer(layer => {
        if (layer._piracyLayer) {
          map.removeLayer(layer);
        }
      });
    };

    clearLayers();

    // Add new piracy zone layers
    piracyZones.forEach(zone => {
      const color = zone.riskLevel === 'high' ? '#ff0000' : 
                   zone.riskLevel === 'medium' ? '#ff8800' : '#ffff00';
      
      // Create polygon for piracy zone
      const polygon = L.polygon(zone.coordinates, {
        color,
        weight: 3,
        opacity: 0.8,
        fillColor: color,
        fillOpacity: 0.15,
        dashArray: '10, 10',
        className: 'piracy-layer'
      }).addTo(map);
      
      // Add popup with zone info
      polygon.bindPopup(`
        <div class="piracy-popup">
          <h4>${zone.name}</h4>
          <p><strong>Risk Level:</strong> <span class="risk-${zone.riskLevel}">${zone.riskLevel.toUpperCase()}</span></p>
          <p><strong>Last Incident:</strong> ${new Date(zone.lastIncident).toLocaleDateString()}</p>
          <p><strong>Alerts:</strong> ${zone.alerts.join(', ')}</p>
          <p class="warning">⚠️ Exercise extreme caution in this area</p>
        </div>
      `);
      
      polygon._piracyLayer = true;

      // Add warning icon
      const center = zone.coordinates[0];
      const icon = L.divIcon({
        html: '⚔️',
        className: 'piracy-icon',
        iconSize: [25, 25]
      });
      
      const marker = L.marker(center, { icon })
        .bindPopup(`<strong>${zone.name}</strong><br>Piracy Risk Zone`)
        .addTo(map);
      
      marker._piracyLayer = true;
    });

    return () => {
      clearLayers();
    };
  }, [piracyZones, mapRef]);

  return null;
};

export default PiracyLayer;