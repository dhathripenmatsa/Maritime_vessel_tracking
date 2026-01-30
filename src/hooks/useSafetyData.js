import { useState, useEffect } from 'react';

export const useSafetyData = () => {
  const [storms, setStorms] = useState([]);
  const [piracyZones, setPiracyZones] = useState([]);
  const [restrictedAreas, setRestrictedAreas] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeLayers, setActiveLayers] = useState({
    storms: true,
    piracy: true,
    restricted: false
  });

  useEffect(() => {
    setTimeout(() => {
      setStorms([{ id: 's1', name: 'Storm Adrian', severity: 'high' }]);
      setPiracyZones([{ id: 'p1', name: 'Gulf of Aden', riskLevel: 'high' }]);
      setLoading(false);
    }, 500);
  }, []);

  const toggleLayer = (layer) => {
    setActiveLayers(prev => ({
      ...prev,
      [layer]: !prev[layer]
    }));
  };

  return {
    storms,
    piracyZones,
    restrictedAreas,
    alerts,
    loading,
    activeLayers,
    toggleLayer,
    checkAlertsForCoordinates: async () => {},
    refresh: () => {}
  };
};