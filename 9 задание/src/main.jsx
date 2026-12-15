import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router-dom';
import App from './App.jsx';
import { store } from './store/index.js';
import './styles.css';

// Provider передаёт Redux-хранилище всем компонентам приложения.
// HashRouter: адреса вида #/task3/add работают и при открытии файла двойным щелчком
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <HashRouter>
        <App />
      </HashRouter>
    </Provider>
  </React.StrictMode>
);
