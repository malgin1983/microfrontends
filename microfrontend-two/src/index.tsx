import React from 'react';
import { createRoot } from 'react-dom/client';
import TodoList from './components/TodoList';
import './index.css';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found');
}

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <div style={{ padding: '2rem' }}>
      <h1>Microfrontend 2 - Todo List (Standalone)</h1>
      <TodoList />
    </div>
  </React.StrictMode>
);

