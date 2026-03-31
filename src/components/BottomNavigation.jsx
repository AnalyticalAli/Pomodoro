import React from 'react';
import { Clock, CheckSquare, BarChart2, Settings } from 'lucide-react';

const navItems = [
  { name: 'Timer', icon: Clock },
  { name: 'Tasks', icon: CheckSquare },
  { name: 'Progress', icon: BarChart2 },
  { name: 'Settings', icon: Settings }
];

export default function BottomNavigation({ activeTab, setActiveTab }) {
  return (
    <div style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: '85px',
      backgroundColor: 'var(--color-bg)',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      zIndex: 100,
      paddingBottom: 'env(safe-area-inset-bottom)'
    }}>
      {navItems.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.name;
        return (
          <button
            key={item.name}
            onClick={() => setActiveTab(item.name)}
            style={{
              flex: 1,
              height: '100%',
              background: 'transparent',
              border: 'none',
              borderRadius: 0,
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              position: 'relative',
              transition: 'none'
            }}
          >
            {isActive && (
              <div style={{
                position: 'absolute',
                top: '12px',
                width: '4px',
                height: '4px',
                backgroundColor: 'var(--color-accent)',
                borderRadius: '50%',
                boxShadow: '0 0 8px var(--color-accent)'
              }} />
            )}
            <Icon 
              size={24} 
              strokeWidth={isActive ? 2.5 : 2} 
              color={isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)'} 
              style={{ transition: 'all 0.1s' }}
            />
            <span style={{ 
              fontFamily: 'var(--font-pixel)',
              fontSize: '0.75rem',
              letterSpacing: '1px',
              color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              textTransform: 'uppercase'
            }}>
              {item.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
