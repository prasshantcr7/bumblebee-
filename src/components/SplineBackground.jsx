import React from 'react';
import Spline from '@splinetool/react-spline';

const SplineBackground = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1
    }}>
      <Spline scene="https://prod.spline.design/v6zZY1RugQfIPj9B/scene.splinecode" />
    </div>
  );
};

export default SplineBackground;
