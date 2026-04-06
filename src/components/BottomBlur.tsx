import React from 'react';

const BottomBlur = () => {
  return (
    <div 
      className="fixed bottom-0 left-0 right-0 h-32 z-[40] pointer-events-none overflow-hidden"
      style={{ position: 'fixed' }}
    >
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 0) 37.5%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 1) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 0) 37.5%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(0.0390625px)',
          WebkitBackdropFilter: 'blur(0.0390625px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 0) 50%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 12.5%, rgba(0, 0, 0, 1) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 0) 50%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(0.078125px)',
          WebkitBackdropFilter: 'blur(0.078125px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 3,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0) 62.5%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 25%, rgba(0, 0, 0, 1) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 0) 62.5%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(0.15625px)',
          WebkitBackdropFilter: 'blur(0.15625px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 4,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 0) 75%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 37.5%, rgba(0, 0, 0, 1) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 0) 75%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(0.3125px)',
          WebkitBackdropFilter: 'blur(0.3125px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 5,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 87.5%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 1) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 0) 87.5%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(0.625px)',
          WebkitBackdropFilter: 'blur(0.625px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 6,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 62.5%, rgba(0, 0, 0, 1) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 0) 100%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(1.25px)',
          WebkitBackdropFilter: 'blur(1.25px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 7,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 1) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 75%, rgba(0, 0, 0, 1) 87.5%, rgba(0, 0, 0, 1) 100%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(2.5px)',
          WebkitBackdropFilter: 'blur(2.5px)'
        }}></div>
        <div style={{
          opacity: 1,
          position: 'absolute',
          inset: 0,
          zIndex: 8,
          maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 87.5%, rgba(0, 0, 0, 1) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0) 87.5%, rgba(0, 0, 0, 1) 100%)',
          borderRadius: '0px',
          pointerEvents: 'none',
          backdropFilter: 'blur(5px)',
          WebkitBackdropFilter: 'blur(5px)'
        }}></div>
      </div>
    </div>
  );
};

export default BottomBlur;
