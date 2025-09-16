import { useState, useEffect, useCallback } from 'react';

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationType, setAnimationType] = useState('dancing');
  const [animationSpeed, setAnimationSpeed] = useState(1);

  const animationTypes = ['dancing', 'bouncing', 'wiggling', 'pulsing'];

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev);
  }, []);

  const changeAnimationType = useCallback((type) => {
    setAnimationType(type);
    if (!isAnimating) {
      setIsAnimating(true);
    }
  }, [isAnimating]);

  const changeAnimationSpeed = useCallback((speed) => {
    setAnimationSpeed(speed);
  }, []);

  const resetAnimation = useCallback(() => {
    setIsAnimating(false);
    setAnimationType('dancing');
    setAnimationSpeed(1);
  }, []);

  return {
    isAnimating,
    animationType,
    animationSpeed,
    animationTypes,
    toggleAnimation,
    changeAnimationType,
    changeAnimationSpeed,
    resetAnimation
  };
};