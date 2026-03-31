import { useState, useEffect, useRef, useCallback } from 'react';
import { useAppContext } from '../context/AppContext';
import { Plus } from 'lucide-react';
import './TimerScreen.css';

const STAGES = ['focus', 'break', 'focus', 'break', 'focus', 'break', 'focus', 'longBreak'];

export default function TimerScreen() {
  const { settings, tasks, completeSession, addTask, toggleTask } = useAppContext();

  const [timeLeft, setTimeLeft] = useState(settings.focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [showFireworks, setShowFireworks] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const [quickTaskInput, setQuickTaskInput] = useState('');
  const [showQuickAdd, setShowQuickAdd] = useState(false);
  const [plantStage, setPlantStage] = useState(0);
  const intervalRef = useRef(null);
  const endTimeRef = useRef(null);

  const currentStage = STAGES[sessionIndex % STAGES.length];
  const activeTasks = tasks.filter(t => !t.completed);
  const currentTask = activeTasks.length > 0 ? activeTasks[0] : null;

  const getDuration = useCallback(() => {
    if (currentStage === 'focus') return settings.focusDuration * 60;
    if (currentStage === 'break') return settings.breakDuration * 60;
    return settings.longBreakDuration * 60;
  }, [currentStage, settings]);

  useEffect(() => {
    setTimeLeft(getDuration());
    setIsRunning(false);
  }, [settings.focusDuration, settings.breakDuration, settings.longBreakDuration, getDuration]);

  useEffect(() => {
    if (isRunning) {
      endTimeRef.current = Date.now() + timeLeft * 1000;
      intervalRef.current = setInterval(() => {
        const remaining = (endTimeRef.current - Date.now()) / 1000;
        if (remaining <= 0) {
          setTimeLeft(0);
          clearInterval(intervalRef.current);
          handleSessionComplete();
        } else {
          setTimeLeft(remaining);
        }
      }, 10);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const handleSessionComplete = () => {
    setIsRunning(false);
    if (currentStage === 'focus') {
      completeSession(settings.focusDuration);
      setPlantStage(prev => Math.min(prev + 1, 5));
      if (settings.animations) {
        setShowFireworks(true);
        setTimeout(() => setShowFireworks(false), 2500);
      }
    }
    setSessionIndex(prev => prev + 1);
    // Auto-set time for next stage
    const nextStage = STAGES[(sessionIndex + 1) % STAGES.length];
    if (nextStage === 'focus') setTimeLeft(settings.focusDuration * 60);
    else if (nextStage === 'break') setTimeLeft(settings.breakDuration * 60);
    else setTimeLeft(settings.longBreakDuration * 60);
  };

  const handleStart = () => {
    setIsRunning(true);
    if (settings.animations) {
      setShowRipple(true);
      setTimeout(() => setShowRipple(false), 800);
    }
  };

  const handlePause = () => setIsRunning(false);

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(getDuration());
  };

  const handleQuickAdd = () => {
    if (quickTaskInput.trim()) {
      addTask({ name: quickTaskInput.trim(), pomodoros: 1, category: 'today' });
      setQuickTaskInput('');
      setShowQuickAdd(false);
    }
  };

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, '0');
  const seconds = String(Math.floor(timeLeft % 60)).padStart(2, '0');
  const millis = String(Math.floor((timeLeft % 1) * 100)).padStart(2, '0');
  const progress = 1 - timeLeft / getDuration();
  const totalSessions = 4;
  const completedSessions = Math.floor(sessionIndex / 2);

  return (
    <div className="timer-screen">
      {showFireworks && settings.animations && <Fireworks />}
      {showRipple && settings.animations && <div className="ripple-effect" />}

      <div className="timer-header pixel-font">
        {currentStage === 'focus' ? 'FOCUS' : 'BREAK'}
      </div>

      {/* Oversized Timer */}
      <div className="timer-display-v2">
        <div className="timer-unit">
          <div className="timer-digits font-hero">{minutes}</div>
          <div className="unit-label">MINUTES</div>
        </div>
        <div className="timer-separator-container">
          <div className="timer-separator font-hero">:</div>
          <div className="unit-label-spacer"></div>
        </div>
        <div className="timer-unit">
          <div className="timer-digits font-hero text-accent">{seconds}</div>
          <div className="unit-label">SECONDS</div>
        </div>
        <div className="timer-separator-container">
          <div className="timer-separator-small font-hero">:</div>
          <div className="unit-label-spacer"></div>
        </div>
        <div className="timer-unit millis-container">
          <div className="timer-digits font-hero text-secondary" style={{ fontSize: '4.5rem' }}>{millis}</div>
          <div className="unit-label">MILLIS</div>
        </div>
      </div>

      {/* Linear High-Density Progress */}
      <div className="linear-progress-container">
        <div className="progress-track">
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={i} 
              className={`progress-tick ${i / 40 < progress ? 'active' : ''}`} 
            />
          ))}
        </div>
      </div>

      {/* Session dots */}
      <div className="session-dots-v2">
        {Array.from({ length: totalSessions }).map((_, i) => (
          <div key={i} className={`session-pill ${i < completedSessions ? 'filled' : ''}`} />
        ))}
      </div>

      {/* Current Task */}
      <div className="current-task-area">
        {currentTask ? (
          <div className="current-task" onClick={() => toggleTask(currentTask.id)}>
            <span className="current-task-label text-secondary">In Progress</span>
            <span className="current-task-name">{currentTask.name}</span>
          </div>
        ) : (
          <div className="current-task text-secondary">No task selected</div>
        )}
      </div>

      {/* Controls */}
      <div className="timer-controls">
        {!isRunning ? (
          <button className="primary timer-btn" onClick={handleStart}>START</button>
        ) : (
          <button className="timer-btn" onClick={handlePause}>PAUSE</button>
        )}
        <button className="timer-btn" onClick={handleReset}>RESET</button>
      </div>

      {/* Quick Add */}
      <div className="quick-add-area">
        {showQuickAdd ? (
          <div className="quick-add-form">
            <input
              className="quick-add-input pixel-font"
              type="text"
              placeholder="Task name..."
              value={quickTaskInput}
              onChange={e => setQuickTaskInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleQuickAdd()}
              autoFocus
            />
            <button className="quick-add-btn" onClick={handleQuickAdd}>ADD</button>
          </div>
        ) : (
          <button className="quick-add-toggle" onClick={() => setShowQuickAdd(true)}>
            <Plus size={16} /> Quick Add Task
          </button>
        )}
      </div>

      {/* Focus Pet */}
      <div className="focus-pet-area">
        <FocusPet stage={plantStage} />
      </div>
    </div>
  );
}

function FocusPet({ stage }) {
  const stages = [
    // stage 0: seed
    ['     ', '  .  ', ' ___ '],
    // stage 1: sprout
    ['  |  ', '  |  ', ' ___ '],
    // stage 2: small
    [' \\|/ ', '  |  ', ' ___ '],
    // stage 3: medium
    [' \\|/ ', ' /|\\ ', '/_|_\\'],
    // stage 4: large
    ['*\\|/*', ' /|\\ ', '/_|_\\'],
    // stage 5: full bloom
    ['*\\✿/*', ' /|\\ ', '/_|_\\'],
  ];
  const plant = stages[Math.min(stage, 5)];
  return (
    <div className="focus-pet">
      <div className="focus-pet-label pixel-font text-secondary">Focus Plant</div>
      <pre className="focus-pet-art dot-font">
        {plant.map((line, i) => <div key={i}>{line}</div>)}
      </pre>
    </div>
  );
}

function Fireworks() {
  const particles = Array.from({ length: 30 });
  return (
    <div className="fireworks-container">
      {particles.map((_, i) => {
        const angle = (i / 30) * 360;
        const dist = 40 + Math.random() * 80;
        const x = Math.cos((angle * Math.PI) / 180) * dist;
        const y = Math.sin((angle * Math.PI) / 180) * dist;
        const size = 3 + Math.random() * 5;
        const delay = Math.random() * 0.5;
        return (
          <div
            key={i}
            className="firework-particle"
            style={{
              '--x': `${x}px`,
              '--y': `${y}px`,
              '--size': `${size}px`,
              '--delay': `${delay}s`,
            }}
          />
        );
      })}
    </div>
  );
}
