import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useAppContext = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  // Settings State
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('focuspixel_settings');
    return saved ? JSON.parse(saved) : {
      focusDuration: 25,
      breakDuration: 5,
      longBreakDuration: 15,
      sound: true,
      notifications: true,
      animations: true
    };
  });

  // Tasks State
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('focuspixel_tasks');
    return saved ? JSON.parse(saved) : [];
  });

  // Progress Stats (Gamification & Charts)
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('focuspixel_stats');
    return saved ? JSON.parse(saved) : {
      totalFocusTime: 0,
      pomodorosCompleted: 0,
      activity: {} // { "YYYY-MM-DD": 3, ... }
    };
  });

  // Save changes to LocalStorage
  useEffect(() => {
    localStorage.setItem('focuspixel_settings', JSON.stringify(settings));
    localStorage.setItem('focuspixel_tasks', JSON.stringify(tasks));
    localStorage.setItem('focuspixel_stats', JSON.stringify(stats));
  }, [settings, tasks, stats]);

  const completeSession = (durationMinutes) => {
    setStats(prev => {
      const today = new Date().toISOString().split('T')[0];
      const todayActivity = (prev.activity[today] || 0) + 1;
      return {
        ...prev,
        totalFocusTime: prev.totalFocusTime + durationMinutes,
        pomodorosCompleted: prev.pomodorosCompleted + 1,
        activity: { ...prev.activity, [today]: todayActivity }
      };
    });
  };

  const addTask = (task) => {
    setTasks(prev => [...prev, { id: Date.now().toString(), completed: false, ...task }]);
  };

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const updateTask = (id, updates) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const value = {
    settings,
    setSettings,
    tasks,
    setTasks,
    stats,
    completeSession,
    addTask,
    toggleTask,
    deleteTask,
    updateTask
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
