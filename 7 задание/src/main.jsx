import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// Начальный список задач передаётся в App через props (раздел гайда «React components»)
const DATA = [
  { id: 'todo-0', name: 'Сдать лабораторную по вебу', completed: true },
  { id: 'todo-1', name: 'Прочитать гайд по React', completed: false },
  { id: 'todo-2', name: 'Подготовиться к зачёту', completed: false }
];

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App tasks={DATA} />
  </React.StrictMode>
);
