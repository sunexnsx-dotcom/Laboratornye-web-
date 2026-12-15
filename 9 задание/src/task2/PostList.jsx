// Список постов: название, текст и дата публикации.
// renderTitle — необязательная функция, чтобы в задании 3 сделать название ссылкой.
export default function PostList({ posts, onDelete, renderTitle, showText = true }) {
  if (posts.length === 0) {
    return <p className="empty">Здесь пока нет ни одного поста.</p>;
  }

  return (
    <ul className="post-list">
      {posts.map((post) => (
        <li key={post.id} className="post">
          <div className="post-head">
            <h3>{renderTitle ? renderTitle(post) : post.title}</h3>
            <button type="button" className="btn small danger" onClick={() => onDelete(post.id)}>
              Удалить
            </button>
          </div>
          {showText && <p className="post-text">{post.text}</p>}
          <time className="post-date" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
        </li>
      ))}
    </ul>
  );
}

export function formatDate(iso) {
  return new Date(iso).toLocaleString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}
