import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Trash2, Plus, ChevronDown, ChevronRight } from 'lucide-react';
import './TasksScreen.css';

export default function TasksScreen() {
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = useAppContext();
  const [showAdd, setShowAdd] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskPomodoros, setNewTaskPomodoros] = useState(1);
  const [newTaskCategory, setNewTaskCategory] = useState('today');
  const [expandedSections, setExpandedSections] = useState({ today: true, upcoming: true, completed: true });
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [confettiTaskId, setConfettiTaskId] = useState(null);

  const todayTasks = tasks.filter(t => !t.completed && t.category === 'today');
  const upcomingTasks = tasks.filter(t => !t.completed && t.category === 'upcoming');
  const completedTasks = tasks.filter(t => t.completed);

  const handleAdd = () => {
    if (newTaskName.trim()) {
      addTask({ name: newTaskName.trim(), pomodoros: newTaskPomodoros, category: newTaskCategory });
      setNewTaskName('');
      setNewTaskPomodoros(1);
      setShowAdd(false);
    }
  };

  const handleToggle = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task && !task.completed) {
      setConfettiTaskId(id);
      setTimeout(() => setConfettiTaskId(null), 1500);
    }
    toggleTask(id);
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditName(task.name);
  };

  const saveEdit = (id) => {
    if (editName.trim()) {
      updateTask(id, { name: editName.trim() });
    }
    setEditingId(null);
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const renderSection = (title, key, taskList) => (
    <div className="task-section">
      <div className="task-section-header pixel-font" onClick={() => toggleSection(key)}>
        {expandedSections[key] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
        <span>{title}</span>
        <span className="task-count text-secondary">{taskList.length}</span>
      </div>
      {expandedSections[key] && (
        <div className="task-list">
          {taskList.length === 0 && (
            <div className="task-empty text-secondary pixel-font">No tasks here</div>
          )}
          {taskList.map(task => (
            <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
              {confettiTaskId === task.id && <ConfettiBurst />}
              <button
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={() => handleToggle(task.id)}
              >
                {task.completed ? '✓' : ''}
              </button>
              <div className="task-info" onClick={() => !task.completed && startEdit(task)}>
                {editingId === task.id ? (
                  <input
                    className="task-edit-input"
                    value={editName}
                    onChange={e => setEditName(e.target.value)}
                    onBlur={() => saveEdit(task.id)}
                    onKeyDown={e => e.key === 'Enter' && saveEdit(task.id)}
                    autoFocus
                  />
                ) : (
                  <span className="task-name">{task.name}</span>
                )}
                <span className="task-pomodoros text-secondary">
                  {'🍅'.repeat(task.pomodoros || 1)}
                </span>
              </div>
              <button className="task-delete" onClick={() => deleteTask(task.id)}>
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="tasks-screen">
      <div className="tasks-header flex-between">
        <h1 className="pixel-font" style={{ fontSize: '1.4rem', letterSpacing: '3px' }}>TASKS</h1>
      </div>

      <hr className="dot-divider" />

      {renderSection('Today', 'today', todayTasks)}
      {renderSection('Upcoming', 'upcoming', upcomingTasks)}
      {renderSection('Completed', 'completed', completedTasks)}

      {/* Add Task */}
      {showAdd ? (
        <div className="add-task-form">
          <input
            className="add-task-input"
            type="text"
            placeholder="Task name..."
            value={newTaskName}
            onChange={e => setNewTaskName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAdd()}
            autoFocus
          />
          <div className="add-task-options">
            <div className="add-task-option">
              <label className="pixel-font text-secondary">Pomodoros</label>
              <div className="pomodoro-picker">
                {[1, 2, 3, 4, 5].map(n => (
                  <button
                    key={n}
                    className={`pomodoro-pick ${newTaskPomodoros === n ? 'active' : ''}`}
                    onClick={() => setNewTaskPomodoros(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
            <div className="add-task-option">
              <label className="pixel-font text-secondary">Category</label>
              <div className="category-picker">
                <button
                  className={`cat-pick ${newTaskCategory === 'today' ? 'active' : ''}`}
                  onClick={() => setNewTaskCategory('today')}
                >Today</button>
                <button
                  className={`cat-pick ${newTaskCategory === 'upcoming' ? 'active' : ''}`}
                  onClick={() => setNewTaskCategory('upcoming')}
                >Upcoming</button>
              </div>
            </div>
          </div>
          <div className="add-task-actions">
            <button onClick={handleAdd} className="primary">SAVE</button>
            <button onClick={() => setShowAdd(false)}>CANCEL</button>
          </div>
        </div>
      ) : (
        <button className="add-task-btn" onClick={() => setShowAdd(true)}>
          <Plus size={18} /> Add Task
        </button>
      )}
    </div>
  );
}

function ConfettiBurst() {
  const pieces = Array.from({ length: 12 });
  return (
    <div className="confetti-container">
      {pieces.map((_, i) => {
        const angle = (i / 12) * 360;
        const dist = 20 + Math.random() * 30;
        const x = Math.cos((angle * Math.PI) / 180) * dist;
        const y = Math.sin((angle * Math.PI) / 180) * dist;
        const colors = ['#FF3B3B', '#FFD93D', '#6BCB77', '#4D96FF', '#FF6B6B'];
        return (
          <div
            key={i}
            className="confetti-piece"
            style={{
              '--x': `${x}px`,
              '--y': `${y}px`,
              '--color': colors[i % colors.length],
              '--delay': `${Math.random() * 0.2}s`,
            }}
          />
        );
      })}
    </div>
  );
}
