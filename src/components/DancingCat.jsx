import React from 'react';
import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

const DancingCat = ({ isAnimating, animationType, animationSpeed }) => {
  const getAnimationClass = () => {
    if (!isAnimating) return '';
    return animationType;
  };

  const getAnimationStyle = () => {
    if (!isAnimating) return {};

    return {
      animationDuration: `${2 / animationSpeed}s`,
      animationTimingFunction: 'ease-in-out',
      animationIterationCount: 'infinite'
    };
  };

  return (
    <div className="cat-container">
      <img
        src={catSvg}
        alt="Dancing Cat"
        className={`dancing-cat ${getAnimationClass()}`}
        style={getAnimationStyle()}
      />
      <div className="cat-shadow"></div>
    </div>
  );
};

export default DancingCat;