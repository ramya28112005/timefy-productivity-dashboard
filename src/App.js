
import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function App() {

  // Task states
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('timefyTasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  const [newTask, setNewTask] = useState('');
  const [category, setCategory] = useState('Study');

  // Focus Timer states
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Save tasks
  useEffect(() => {
    localStorage.setItem('timefyTasks', JSON.stringify(tasks));
  }, [tasks]);

  // Timer countdown
  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSecondsLeft(prev => Math.max(prev - 1, 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  // Stop timer at zero
  useEffect(() => {
    if (secondsLeft === 0) {
      setIsRunning(false);
    }
  }, [secondsLeft]);

  // Timer functions
  const startTimer = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(25 * 60);
    }
    setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(25 * 60);
  };

  const formatTime = () => {
    const minutes = Math.floor(secondsLeft / 60);
    const seconds = secondsLeft % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  // Add task
  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        text: newTask.trim(),
        category,
        completed: false
      }
    ]);

    setNewTask('');
  };

  // Complete or undo task
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Progress
  const completedCount = tasks.filter(task => task.completed).length;

  const today = new Date();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="dashboard-background">

      <Container fluid className="dashboard-container">

        <Row className="g-0">

          {/* Main Dashboard - Sidebar Removed */}
          <Col lg={12} className="main-content">

            {/* Top bar */}
            <div className="topbar">

              <div>
                <h5>My Dashboard</h5>
                <small>Welcome to your workspace</small>
              </div>

              <div className="profile">
                <span>🔔</span>
            
                <strong>Today</strong>
              </div>

            </div>

            <Row className="g-3">

              {/* Welcome section */}
              <Col lg={7}>

                <div className="welcome-card">

                  <div>
                    <p className="welcome-small">
                      YOUR PRODUCTIVITY SPACE
                    </p>

                    <h2>Welcome Back,Let's Get Things Done! 🌿</h2>

                    <p>
                      You have {tasks.length - completedCount} tasks waiting for you today.
                    </p>

                    <span className="welcome-tag">
                      Make today productive ✨
                    </span>
                  </div>

                  <div className="welcome-illustration">🌳</div>

                </div>

              </Col>

              {/* Calendar */}
              <Col lg={5}>

                <div className="dashboard-card calendar-card">

                  <h5>📅 Calendar</h5>

                  <h6>
                    {today.toLocaleString('en-US', {
                      month: 'long',
                      year: 'numeric'
                    })}
                  </h6>

                  <div className="calendar-grid">

                    {days.map(day => (
                      <div className="calendar-day" key={day}>
                        {day}
                      </div>
                    ))}

                    {Array.from(
                      {
                        length: new Date(
                          today.getFullYear(),
                          today.getMonth(),
                          1
                        ).getDay()
                      },
                      (_, i) => <div key={`empty-${i}`} />
                    )}

                    {Array.from(
                      {
                        length: new Date(
                          today.getFullYear(),
                          today.getMonth() + 1,
                          0
                        ).getDate()
                      },
                      (_, i) => (
                        <div
                          key={i}
                          className={`calendar-date ${
                            i + 1 === today.getDate()
                              ? 'today-date'
                              : ''
                          }`}
                        >
                          {i + 1}
                        </div>
                      )
                    )}

                  </div>

                </div>

              </Col>

              {/* Today's Tasks */}
              <Col lg={7}>

                <div className="dashboard-card tasks-card">

                  <div className="section-heading">

                    <div>
                      <h5>Today's Tasks</h5>
                      <small>Manage your daily activities</small>
                    </div>

                    <span className="task-total">
                      {tasks.length} Tasks
                    </span>

                  </div>

                  <Form onSubmit={addTask} className="add-task-form">

                    <Form.Control
                      type="text"
                      placeholder="What do you need to do today?"
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                    />

                    <Form.Select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                    >
                      <option>Study</option>
                      <option>Work</option>
                      <option>Personal</option>
                      <option>Health</option>
                    </Form.Select>

                    <Button type="submit">
                      + Add
                    </Button>

                  </Form>

                  <div className="task-list">

                    {tasks.length === 0 ? (

                      <div className="empty-tasks">
                        <span>🌷</span>
                        <p>No tasks added yet.</p>
                        <small>Add a task to get started!</small>
                      </div>

                    ) : (

                      tasks.map(task => (

                        <div className="dashboard-task" key={task.id}>

                          <div className="task-info">

                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() => toggleTask(task.id)}
                            />

                            <div>

                              <span className={
                                task.completed ? 'task-done' : ''
                              }>
                                {task.text}
                              </span>

                              <small>{task.category}</small>

                            </div>

                          </div>

                          <Button
                            variant="outline-danger"
                            size="sm"
                            onClick={() => deleteTask(task.id)}
                          >
                            Delete
                          </Button>

                        </div>

                      ))

                    )}

                  </div>

                </div>

              </Col>

              {/* Focus Timer and Progress */}
              <Col lg={5}>

                <div className="focus-card">

                  <h5>🌳 Focus Time</h5>

                  <p>
                    Take a moment and concentrate on your goals.
                  </p>

                  <div className="timer-display">
                    {formatTime()}
                  </div>

                  <div className="timer-label">
                    {secondsLeft === 0
                      ? 'SESSION COMPLETED'
                      : isRunning
                        ? 'FOCUS SESSION IN PROGRESS'
                        : 'MINUTES OF FOCUS'
                    }
                  </div>

                  <div className="timer-controls">

                    <Button
                      className="focus-button"
                      onClick={isRunning ? pauseTimer : startTimer}
                    >
                      {isRunning ? '⏸ Pause' : '▶ Start Focus'}
                    </Button>

                    <Button
                      className="reset-button"
                      onClick={resetTimer}
                    >
                      ↻ Reset
                    </Button>

                  </div>

                  <div className="focus-message">
                    Small steps create big achievements 🌱
                  </div>

                </div>

                {/* Progress */}
                <div className="dashboard-card progress-card">

                  <h5>📊 Your Progress</h5>

                  <div className="progress-numbers">
                    <strong>{completedCount}</strong>
                    <span>of {tasks.length} tasks completed</span>
                  </div>

                  <div className="progress-track">

                    <div
                      className="progress-fill"
                      style={{
                        width: tasks.length
                          ? `${completedCount / tasks.length * 100}%`
                          : '0%'
                      }}
                    />

                  </div>

                </div>

              </Col>

            </Row>

            <div className="dashboard-footer">
              Made with ♥ | Timefy Productivity Dashboard
            </div>

          </Col>

        </Row>

      </Container>

    </div>
  );
}

export default App;
