import React, { useEffect } from 'react';
import L from 'leaflet';
import { useSafetyData } from '../../hooks/useSafetyData';

const StormLayer = ({ mapRef }) => {
  const { storms } = useSafetyData();

  useEffect(() => {
    if (!mapRef.current || storms.length === 0) return;

    const map = mapRef.current;
    
    // Clear existing storm layers
    const clearLayers = () => {
      map.eachLayer(layer => {
        if (layer._stormLayer) {
          map.removeLayer(layer);
        }
      });
    };

    clearLayers();

    // Add new storm layers
    storms.forEach(storm => {
      const color = storm.severity === 'high' ? '#ff4444' : 
                   storm.severity === 'medium' ? '#ffaa00' : '#44aaff';
      
      // Create polygon for storm area
      const polygon = L.polygon(storm.coordinates, {
        color,
        weight: 2,
        opacity: 0.7,
        fillColor: color,
        fillOpacity: 0.2,
        className: 'storm-layer'
      }).addTo(map);
      
      // Add popup with storm info
      polygon.bindPopup(`
        <div class="storm-popup">
          <h4>${storm.name}</h4>
          <p><strong>Type:</strong> ${storm.type}</p>
          <p><strong>Severity:</strong> <span class="severity-${storm.severity}">${storm.severity.toUpperCase()}</span></p>
          <p><strong>Speed:</strong> ${storm.speed} knots</p>
          <p><strong>Direction:</strong> ${storm.direction}</p>
          <p><strong>Radius:</strong> ${storm.radius} km</p>
        </div>
      `);
      
      // Mark as storm layer for easy removal
      polygon._stormLayer = true;

      // Add storm icon at center
      const center = storm.coordinates[0];
      const icon = L.divIcon({
        html: '⛈️',
        className: 'storm-icon',
        iconSize: [30, 30]
      });
      
      const marker = L.marker(center, { icon })
        .bindPopup(`<strong>${storm.name}</strong><br>Click for details`)
        .addTo(map);
      
      marker._stormLayer = true;
    });

    // Cleanup on unmount
    return () => {
      clearLayers();
    };
  }, [storms, mapRef]);

  return null; // This component doesn't render anything itself
};

export default StormLayer;