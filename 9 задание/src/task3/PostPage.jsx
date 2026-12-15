import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { formatDate } from '../task2/PostList.jsx';
import { blogSlice, selectBlogPostById } from '../store/postsSlice.js';

// Страница просмотра отдельного поста (id берётся из адреса)
export default function PostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const post = useSelector((state) => selectBlogPostById(state, id));

  if (!post) {
    return (
      <>
        <h2>Пост не найден</h2>
        <Link to="/task3">← Назад в ленту</Link>
      </>
    );
  }

  function handleDelete() {
    dispatch(blogSlice.actions.postDeleted(post.id));
    navigate('/task3');
  }

  return (
    <article className="post single">
      <Link to="/task3">← Назад в ленту</Link>
      <h2>{post.title}</h2>
      <time className="post-date" dateTime={post.date}>
        Опубликовано: {formatDate(post.date)}
      </time>
      <p className="post-text">{post.text}</p>
      <button type="button" className="btn danger" onClick={handleDelete}>
        Удалить этот пост
      </button>
    </article>
  );
}
