import { useState } from 'react';

// Форма добавления поста: название и текст
export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError('Название и текст поста обязательны');
      return;
    }
    onAdd(title.trim(), text.trim());
    setTitle('');
    setText('');
    setError('');
  }

  return (
    <form className="post-form" onSubmit={handleSubmit} noValidate>
      <label className="field">
        <span>Название</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Название поста" />
      </label>
      <label className="field">
        <span>Текст</span>
        <textarea rows="4" value={text} onChange={(e) => setText(e.target.value)} placeholder="Текст поста" />
      </label>
      {error && <small className="error">{error}</small>}
      <div className="buttons">
        <button type="submit" className="btn primary">Добавить пост</button>
      </div>
    </form>
  );
}
