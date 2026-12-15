import { NavLink, Routes, Route, Navigate } from 'react-router-dom';
import ProductCalculator from './task1/ProductCalculator.jsx';
import AppComponent from './task2/AppComponent.jsx';
import BlogApp from './task3/BlogApp.jsx';

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <h1>Задание 9. React + Redux: формы, хранилище, маршрутизация</h1>
        <nav className="tabs">
          <NavLink to="/task1">1. Калькулятор продуктов</NavLink>
          <NavLink to="/task2">2. Посты</NavLink>
          <NavLink to="/task3">3. Блог (страницы)</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/task1" replace />} />
          <Route path="/task1" element={<ProductCalculator />} />
          <Route path="/task2" element={<AppComponent />} />
          <Route path="/task3/*" element={<BlogApp />} />
          <Route path="*" element={<Navigate to="/task1" replace />} />
        </Routes>
      </main>
    </div>
  );
}
