import { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPosts = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.get('https://jsonplaceholder.typicode.com/posts?_limit=10');
      setPosts(response.data);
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
          <p className="hint">Нажмите кнопку, чтобы загрузить данные</p>
        )}

        {posts.length > 0 && (
          <ul className="post-list">
            {posts.map(({ id, title, body }) => (
              <li key={id} className="post-card">
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}

export default App;