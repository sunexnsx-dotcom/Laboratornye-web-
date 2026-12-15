import { NavLink, Routes, Route } from 'react-router-dom';
import PostsPage from './PostsPage.jsx';
import AddPostPage from './AddPostPage.jsx';
import PostPage from './PostPage.jsx';

// Задание 3. Приложение из задания 2, разбитое на отдельные страницы:
// список постов, добавление поста, просмотр одного поста.
// Посты хранятся в Redux-хранилище (срез blog), поэтому при переходах
// между страницами данные сохраняются, а каждая страница сама берёт их из store.
export default function BlogApp() {
  return (
    <section className="card">
      <nav className="subnav">
        <NavLink to="/task3" end>Лента</NavLink>
        <NavLink to="/task3/add">Новый пост</NavLink>
      </nav>

      <Routes>
        <Route index element={<PostsPage />} />
        <Route path="add" element={<AddPostPage />} />
        <Route path="post/:id" element={<PostPage />} />
      </Routes>
    </section>
  );
}
