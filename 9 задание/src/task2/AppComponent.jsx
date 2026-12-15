import { useDispatch, useSelector } from 'react-redux';
import PostForm from './PostForm.jsx';
import PostList from './PostList.jsx';
import { postsSlice, selectPosts } from '../store/postsSlice.js';

const { postAdded, postDeleted } = postsSlice.actions;

// Задание 2. Главный компонент: объединяет два независимых компонента —
// форму добавления поста и список постов. Посты хранятся в Redux-хранилище
// (срез posts), изменения — через dispatch действий postAdded и postDeleted.
export default function AppComponent() {
  const dispatch = useDispatch();
  const posts = useSelector(selectPosts);

  return (
    <section className="card">
      <h2>Лента постов</h2>
      <PostForm onAdd={(title, text) => dispatch(postAdded(title, text))} />
      <PostList posts={posts} onDelete={(id) => dispatch(postDeleted(id))} />
    </section>
  );
}
