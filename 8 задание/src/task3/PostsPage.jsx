import { Link } from 'react-router-dom';
import PostList from '../task2/PostList.jsx';

// Страница списка постов: название — ссылка на страницу поста
export default function PostsPage({ posts, onDelete }) {
  return (
    <>
      <h2>Лента</h2>
      {posts.length === 0 ? (
        <p className="empty">
          Здесь пока пусто. <Link to="/task3/add">Написать первый пост</Link>
        </p>
      ) : (
        <PostList
          posts={posts}
          onDelete={onDelete}
          showText={false}
          renderTitle={(post) => <Link to={`/task3/post/${post.id}`}>{post.title}</Link>}
        />
      )}
    </>
  );
}
