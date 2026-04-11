import React from 'react';

const TaskItem = ({ task, onToggle }) => {
  return (
    <li className={`flex items-center justify-between p-4 mb-3 rounded-xl border transition-all duration-300 ${
      task.completed 
      ? 'bg-green-50 border-green-200 shadow-sm' 
      : 'bg-white border-gray-100 shadow-md hover:shadow-lg'
    }`}>
      <span className={`text-lg font-medium ${
        task.completed ? 'line-through text-gray-400' : 'text-gray-700'
      }`}>
        {task.text}
      </span>
      
      <button 
        onClick={() => onToggle(task.id)}
        className={`px-5 py-2 rounded-full font-semibold transition-all ${
          task.completed 
          ? 'bg-gray-200 text-gray-600 hover:bg-gray-300' 
          : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
        }`}
      >
        {task.completed ? 'Undo' : 'Complete'}
      </button>
    </li>
  );
};

export default TaskItem;
