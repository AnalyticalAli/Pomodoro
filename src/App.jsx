import { useState, useEffect } from 'react';
import BottomNavigation from './components/BottomNavigation';
import TimerScreen from './screens/TimerScreen';
import TasksScreen from './screens/TasksScreen';
import ProgressScreen from './screens/ProgressScreen';
import SettingsScreen from './screens/SettingsScreen';
import Splash from './screens/Splash';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState('Timer');

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <Splash />;
  }

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      height: '100%', 
      width: '100%',
      paddingTop: 'env(safe-area-inset-top)'
    }}>
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        padding: '32px 20px', 
        paddingBottom: 'calc(100px + env(safe-area-inset-bottom))' 
      }}>
        {activeTab === 'Timer' && <TimerScreen />}
        {activeTab === 'Tasks' && <TasksScreen />}
        {activeTab === 'Progress' && <ProgressScreen />}
        {activeTab === 'Settings' && <SettingsScreen />}
      </div>
      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
