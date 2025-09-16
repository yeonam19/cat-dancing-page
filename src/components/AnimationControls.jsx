import React from 'react';

const AnimationControls = ({
  isAnimating,
  animationType,
  animationSpeed,
  animationTypes,
  onToggleAnimation,
  onChangeAnimationType,
  onChangeAnimationSpeed,
  onResetAnimation
}) => {
  return (
    <div className="control-panel">
      <button
        className={`control-btn ${isAnimating ? 'active' : ''}`}
        onClick={onToggleAnimation}
      >
        {isAnimating ? '멈추기' : '춤추기'}
      </button>

      {animationTypes.map((type) => (
        <button
          key={type}
          className={`control-btn ${animationType === type && isAnimating ? 'active' : ''}`}
          onClick={() => onChangeAnimationType(type)}
        >
          {getAnimationLabel(type)}
        </button>
      ))}

      <div className="speed-control">
        <label htmlFor="speed" className="speed-label">속도: {animationSpeed}x</label>
        <input
          type="range"
          id="speed"
          min="0.5"
          max="3"
          step="0.5"
          value={animationSpeed}
          onChange={(e) => onChangeAnimationSpeed(parseFloat(e.target.value))}
          className="speed-slider"
        />
      </div>

      <button className="control-btn" onClick={onResetAnimation}>
        리셋
      </button>
    </div>
  );
};

const getAnimationLabel = (type) => {
  const labels = {
    dancing: '댄싱',
    bouncing: '바운싱',
    wiggling: '흔들기',
    pulsing: '펄싱'
  };
  return labels[type] || type;
};

export default AnimationControls;