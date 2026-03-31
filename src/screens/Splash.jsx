import { useEffect, useState } from 'react';

export default function Splash() {
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setBlink(prev => !prev), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex-center" style={{ width: '100%', height: '100%', flexDirection: 'column' }}>
      <div className="pixel-font text-accent" style={{ fontSize: '2rem', marginBottom: '16px' }}>
        FOCUS_PIXEL
      </div>
      <div 
        className="dot-font" 
        style={{ 
          opacity: blink ? 1 : 0, 
          transition: 'opacity 0.2s', 
          color: 'var(--color-text-secondary)' 
        }}
      >
        [ LOADING... ]
      </div>
    </div>
  );
}
