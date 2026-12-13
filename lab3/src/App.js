import { useState } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      if (!response.ok) throw new Error('Ошибка сети');
      const data = await response.json();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Посты с JSONPlaceholder</h1>
        <button onClick={loadPosts} disabled={isLoading}>
          {isLoading ? 'Загрузка...' : 'Загрузить посты'}
        </button>
      </header>

      <main className="content">
        {error && <p className="error">Ошибка: {error}</p>}
        
        {!isLoading && !error && posts.length === 0 && (
          <p className="hint">Нажмите кнопку, чтобы загрузить данные...</p>
        )}

        {posts.map(({ id, title, body }) => (
          <article key={id} className="post-card">
            <h3>{title}</h3>
            <p>{body}</p>
          </article>
        ))}
      </main>
    </div>
  );
}

export default App;