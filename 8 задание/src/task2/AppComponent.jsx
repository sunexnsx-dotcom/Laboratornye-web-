import { useState } from 'react';
import PostForm from './PostForm.jsx';
import PostList from './PostList.jsx';

// Задание 2. Главный компонент: объединяет два независимых компонента —
// форму добавления поста и список постов. Состояние хранится в хуке useState.
export default function AppComponent() {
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
      <h2>Лента постов</h2>
      <PostForm onAdd={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </section>
  );
}
