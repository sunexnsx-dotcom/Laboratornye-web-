import { useState } from 'react';
import { NavLink, Routes, Route } from 'react-router-dom';
import PostsPage from './PostsPage.jsx';
import AddPostPage from './AddPostPage.jsx';
import PostPage from './PostPage.jsx';

// Задание 3. Приложение из задания 2, разбитое на отдельные страницы:
// список постов, добавление поста, просмотр одного поста.
export default function BlogApp() {
  const [posts, setPosts] = useState([]);

  function addPost(title, text) {
    const post = { id: Date.now(), title, text, date: new Date().toISOString() };
    setPosts([post, ...posts]);
  }

  function deletePost(id) {
    setPosts(posts.filter((p) => p.id !== id));
  }

  return (
    <section className="card">
      <nav className="subnav">
        <NavLink to="/task3" end>Лента</NavLink>
        <NavLink to="/task3/add">Новый пост</NavLink>
      </nav>

      <Routes>
        <Route index element={<PostsPage posts={posts} onDelete={deletePost} />} />
        <Route path="add" element={<AddPostPage onAdd={addPost} />} />
        <Route path="post/:id" element={<PostPage posts={posts} onDelete={deletePost} />} />
      </Routes>
    </section>
  );
}
