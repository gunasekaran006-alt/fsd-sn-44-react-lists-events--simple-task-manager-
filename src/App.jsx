import React, { useState } from 'react';
import TaskList from './assets/components/TaskList';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Explore React Lists & Keys", completed: false },
    { id: 2, text: "Master Tailwind Utility Classes", completed: false },
    { id: 3, text: "Build Professional GitHub Portfolio", completed: false },
  ]);

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">
              Task Pro
            </h1>
            <p className="text-slate-500 mt-2 font-medium">
              Manage your React learning journey
            </p>
          </div>

          <TaskList tasks={tasks} onToggle={toggleTask} />

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              React + Tailwind + Vite
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
