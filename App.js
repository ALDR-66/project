import React, { useEffect, useState } from 'react';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import api from './api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = (task) => setTasks(prev => [task, ...prev]);
  const updateTaskInState = (updated) => setTasks(prev => prev.map(t=> t._id===updated._id?updated:t));
  const removeTask = (id) => setTasks(prev => prev.filter(t=>t._id!==id));

  const filtered = tasks.filter(t => filter==='All' ? true : t.status===filter);

  return (
    <div className="container">
      <h1>Task Manager</h1>
      <TaskForm onAdd={addTask} />
      <div style={{marginTop:12}}>
        <label>Filter: </label>
        <select value={filter} onChange={e=>setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>Completed</option>
        </select>
        <span style={{marginLeft:12}}>Pending: {tasks.filter(t=>t.status==='Pending').length} • Completed: {tasks.filter(t=>t.status==='Completed').length}</span>
      </div>
      <TaskList tasks={filtered} onUpdate={updateTaskInState} onDelete={removeTask} />
    </div>
  );
}
