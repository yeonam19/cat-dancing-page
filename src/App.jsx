import React from 'react';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './App.css';
import './styles/global.css';
import './styles/animations.css';

function App() {
  const {
    isAnimating,
    animationType,
    animationSpeed,
    animationTypes,
    toggleAnimation,
    changeAnimationType,
    changeAnimationSpeed,
    resetAnimation
  } = useAnimation();

  return (
    <div className="app">
      <h1 className="app-title">🐱 댄싱 고양이 🐱</h1>

      <DancingCat
        isAnimating={isAnimating}
        animationType={animationType}
        animationSpeed={animationSpeed}
      />

      <AnimationControls
        isAnimating={isAnimating}
        animationType={animationType}
        animationSpeed={animationSpeed}
        animationTypes={animationTypes}
        onToggleAnimation={toggleAnimation}
        onChangeAnimationType={changeAnimationType}
        onChangeAnimationSpeed={changeAnimationSpeed}
        onResetAnimation={resetAnimation}
      />
    </div>
  );
}

export default App
