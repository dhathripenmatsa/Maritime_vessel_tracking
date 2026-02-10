// Utility functions for replay functionality

export const interpolatePosition = (pos1, pos2, ratio) => {
  // Linear interpolation between two positions
  return {
    latitude: pos1.latitude + (pos2.latitude - pos1.latitude) * ratio,
    longitude: pos1.longitude + (pos2.longitude - pos1.longitude) * ratio,
    heading: interpolateAngle(pos1.heading || 0, pos2.heading || 0, ratio),
    speed: pos1.speed + (pos2.speed - pos1.speed) * ratio,
    timestamp: new Date(pos1.timestamp.getTime() + 
      (pos2.timestamp - pos1.timestamp) * ratio)
  };
};

export const interpolateAngle = (angle1, angle2, ratio) => {
  // Handle angle interpolation (wrapping around 360)
  const diff = ((angle2 - angle1 + 180) % 360) - 180;
  return (angle1 + diff * ratio + 360) % 360;
};

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  // Haversine formula for distance in kilometers
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

export const toRad = (degrees) => {
  return degrees * (Math.PI / 180);
};

export const generateRoutePath = (positions) => {
  // Convert positions to GeoJSON LineString
  if (!positions || positions.length === 0) return null;
  
  const coordinates = positions.map(pos => [pos.longitude, pos.latitude]);
  
  return {
    type: 'Feature',
    geometry: {
      type: 'LineString',
      coordinates: coordinates
    },
    properties: {
      timestamps: positions.map(pos => pos.timestamp.toISOString()),
      speeds: positions.map(pos => pos.speed || 0)
    }
  };
};

export const findClosestPosition = (positions, targetTime) => {
  if (!positions || positions.length === 0) return null;
  
  const target = targetTime.getTime();
  let closest = positions[0];
  let minDiff = Math.abs(new Date(closest.timestamp).getTime() - target);
  
  for (let i = 1; i < positions.length; i++) {
    const diff = Math.abs(new Date(positions[i].timestamp).getTime() - target);
    if (diff < minDiff) {
      minDiff = diff;
      closest = positions[i];
    }
  }
  
  return closest;
};

export const calculateTotalDistance = (positions) => {
  if (!positions || positions.length < 2) return 0;
  
  let total = 0;
  for (let i = 1; i < positions.length; i++) {
    const prev = positions[i - 1];
    const curr = positions[i];
    total += calculateDistance(
      prev.latitude,
      prev.longitude,
      curr.latitude,
      curr.longitude
    );
  }
  
  return total;
};

export const formatDuration = (milliseconds) => {
  const seconds = Math.floor(milliseconds / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  
  if (days > 0) return `${days}d ${hours % 24}h`;
  if (hours > 0) return `${hours}h ${minutes % 60}m`;
  if (minutes > 0) return `${minutes}m ${seconds % 60}s`;
  return `${seconds}s`;
};

export const compressPositions = (positions, tolerance = 0.0001) => {
  // Douglas-Peucker algorithm for simplifying routes
  if (positions.length <= 2) return positions;
  
  const line = positions.map(p => ({ x: p.longitude, y: p.latitude }));
  const simplified = douglasPeucker(line, tolerance);
  
  return simplified.map((point, index) => ({
    ...positions[index],
    longitude: point.x,
    latitude: point.y
  }));
};

const douglasPeucker = (points, epsilon) => {
  if (points.length <= 2) return points;
  
  const firstPoint = points[0];
  const lastPoint = points[points.length - 1];
  
  let maxDistance = 0;
  let index = 0;
  
  for (let i = 1; i < points.length - 1; i++) {
    const distance = perpendicularDistance(points[i], firstPoint, lastPoint);
    if (distance > maxDistance) {
      maxDistance = distance;
      index = i;
    }
  }
  
  if (maxDistance > epsilon) {
    const left = points.slice(0, index + 1);
    const right = points.slice(index);
    
    const recursiveLeft = douglasPeucker(left, epsilon);
    const recursiveRight = douglasPeucker(right, epsilon);
    
    return recursiveLeft.slice(0, -1).concat(recursiveRight);
  } else {
    return [firstPoint, lastPoint];
  }
};

const perpendicularDistance = (point, lineStart, lineEnd) => {
  const area = Math.abs(
    (lineEnd.y - lineStart.y) * point.x -
    (lineEnd.x - lineStart.x) * point.y +
    lineEnd.x * lineStart.y -
    lineEnd.y * lineStart.x
  );
  
  const lineLength = Math.sqrt(
    Math.pow(lineEnd.x - lineStart.x, 2) +
    Math.pow(lineEnd.y - lineStart.y, 2)
  );
  
  return area / lineLength;
};