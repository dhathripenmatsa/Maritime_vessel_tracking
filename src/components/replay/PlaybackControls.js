import React from 'react';
import './PlaybackControls.css';

const PlaybackControls = ({
  isPlaying,
  currentTime,
  timeRange,
  onPlayPause,
  onSpeedChange,
  onSkipToStart,
  onSkipToEnd,
  onFrameBackward,
  onFrameForward,
  playbackSpeed,
  frameRate = 30
}) => {
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit',
      hour12: false 
    });
  };

  const calculateProgress = () => {
    const total = timeRange.end - timeRange.start;
    const current = currentTime - timeRange.start;
    return (current / total) * 100;
  };

  return (
    <div className="playback-controls">
      <div className="time-display">
        <span className="current">{formatTime(currentTime)}</span>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${calculateProgress()}%` }}
          ></div>
        </div>
        <span className="total">{formatTime(timeRange.end)}</span>
      </div>

      <div className="control-buttons">
        <button
          onClick={onSkipToStart}
          className="control-btn"
          title="Skip to start"
        >
          <i className="fas fa-step-backward"></i>
        </button>

        <button
          onClick={onFrameBackward}
          className="control-btn"
          title={`Previous frame (${frameRate}fps)`}
        >
          <i className="fas fa-backward"></i>
        </button>

        <button
          onClick={onPlayPause}
          className="control-btn play-btn"
          title={isPlaying ? 'Pause' : 'Play'}
        >
          <i className={`fas fa-${isPlaying ? 'pause' : 'play'}`}></i>
        </button>

        <button
          onClick={onFrameForward}
          className="control-btn"
          title={`Next frame (${frameRate}fps)`}
        >
          <i className="fas fa-forward"></i>
        </button>

        <button
          onClick={onSkipToEnd}
          className="control-btn"
          title="Skip to end"
        >
          <i className="fas fa-step-forward"></i>
        </button>
      </div>

      <div className="speed-control">
        <select
          value={playbackSpeed}
          onChange={(e) => onSpeedChange(parseFloat(e.target.value))}
          className="speed-select"
        >
          <option value={0.25}>0.25x</option>
          <option value={0.5}>0.5x</option>
          <option value={1}>1x</option>
          <option value={2}>2x</option>
          <option value={5}>5x</option>
          <option value={10}>10x</option>
          <option value={30}>30x</option>
        </select>
      </div>
    </div>
  );
};

export default PlaybackControls;