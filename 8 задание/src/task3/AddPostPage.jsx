import { useNavigate } from 'react-router-dom';
import PostForm from '../task2/PostForm.jsx';

// Страница добавления поста. После публикации — переход к списку
export default function AddPostPage({ onAdd }) {
  const navigate = useNavigate();

  function handleAdd(title, text) {
    onAdd(title, text);
    navigate('/task3');
  }

  return (
    <>
      <h2>Написать пост</h2>
      <PostForm onAdd={handleAdd} />
    </>
  );
}
