import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import PostForm from '../task2/PostForm.jsx';
import { blogSlice } from '../store/postsSlice.js';

// Страница добавления поста. После публикации — переход к списку
export default function AddPostPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleAdd(title, text) {
    dispatch(blogSlice.actions.postAdded(title, text));
    navigate('/task3');
  }

  return (
    <>
      <h2>Написать пост</h2>
      <PostForm onAdd={handleAdd} />
    </>
  );
}
