import React, { useEffect } from 'react';
import L from 'leaflet';
import { useSafetyData } from '../../hooks/useSafetyData';

const RestrictedLayer = ({ mapRef }) => {
  const { restrictedAreas } = useSafetyData();

  useEffect(() => {
    if (!mapRef.current || restrictedAreas.length === 0) return;

    const map = mapRef.current;
    
    // Clear existing restricted layers
    const clearLayers = () => {
      map.eachLayer(layer => {
        if (layer._restrictedLayer) {
          map.removeLayer(layer);
        }
      });
    };

    clearLayers();

    // Add restricted areas
    restrictedAreas.forEach(area => {
      const color = area.type === 'military' ? '#ff0000' : '#00aa00';
      const pattern = area.type === 'military' ? '5, 5' : null;
      
      const polygon = L.polygon(area.coordinates, {
        color,
        weight: 2,
        opacity: 0.6,
        fillColor: color,
        fillOpacity: 0.1,
        dashArray: pattern,
        className: 'restricted-layer'
      }).addTo(map);
      
      polygon.bindPopup(`
        <div class="restricted-popup">
          <h4>${area.name}</h4>
          <p><strong>Type:</strong> ${area.type}</p>
          <p><strong>Reason:</strong> ${area.reason}</p>
          <p class="restricted-warning">🚫 Restricted Area - No Entry</p>
        </div>
      `);
      
      polygon._restrictedLayer = true;

      // Add restricted icon
      const center = area.coordinates[0];
      const icon = L.divIcon({
        html: '🚫',
        className: 'restricted-icon',
        iconSize: [20, 20]
      });
      
      const marker = L.marker(center, { icon })
        .bindPopup(`<strong>${area.name}</strong><br>Restricted Area`)
        .addTo(map);
      
      marker._restrictedLayer = true;
    });

    return () => {
      clearLayers();
    };
  }, [restrictedAreas, mapRef]);

  return null;
};