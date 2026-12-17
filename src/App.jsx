import { Activity, AlertCircle, ArrowUpRight, CheckCircle2, Code2, Database, RefreshCw, Wifi } from 'lucide-react';
import useFetch from './hooks/useFetch.js';

const API_URL = 'https://jsonplaceholder.typicode.com/posts';

function App() {
  const { data, loading, error } = useFetch(API_URL);
  const posts = Array.isArray(data) ? data.slice(0, 9) : [];

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-icon"><Activity size={20} /></span> fetchly<span className="brand-dot">.</span></a>
        <span className="top-tag"><span className="live-dot" /> REACT CUSTOM HOOKS</span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">LESS REPETITION. MORE REACTION.</p>
            <h1>Fetch data.<br /><em>Simply.</em></h1>
            <p className="hero-description">A reusable React custom hook that keeps API requests clean, simple, and easy to manage.</p>
            <div className="hook-pill"><Code2 size={16} /><code>useFetch(url)</code><span>↗</span></div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="visual-card">
              <div className="visual-card-top"><span /><span /><span /><small>useFetch.js</small></div>
              <div className="code-lines">
                <p><i>const</i> {'{ data, loading, error }'}</p>
                <p className="indent">= <b>useFetch</b>(url);</p>
                <div className="code-divider" />
                <p><strong>✓</strong> <span>Fetch API data</span></p>
                <p><strong>✓</strong> <span>Track loading state</span></p>
                <p><strong>✓</strong> <span>Handle errors</span></p>
              </div>
              <div className="visual-footer"><Wifi size={14} /> API CONNECTION READY</div>
            </div>
            <div className="floating-chip"><Database size={17} /> JSON DATA</div>
          </div>
        </section>

        <section className="results-section">
          <div className="section-heading">
            <div><p className="eyebrow">LIVE API RESPONSE</p><h2>Latest posts</h2></div>
            <span className="endpoint"><span className="endpoint-dot" /> JSONPlaceholder API</span>
          </div>

          {loading && (
            <div className="state-panel">
              <div className="spinner" />
              <h3>Fetching your data...</h3>
              <p>Please wait while the API responds.</p>
            </div>
          )}

          {error && !loading && (
            <div className="state-panel error-panel">
              <AlertCircle size={30} />
              <h3>Something went wrong</h3>
              <p>{error.message}</p>
              <button className="retry-button" onClick={() => window.location.reload()}><RefreshCw size={15} /> Try again</button>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <>
              <div className="success-note"><CheckCircle2 size={16} /> Data fetched successfully <span>{posts.length} posts displayed</span></div>
              <div className="post-grid">
                {posts.map((post) => (
                  <article className="post-card" key={post.id}>
                    <div className="post-card-top"><span>POST / {String(post.id).padStart(2, '0')}</span><ArrowUpRight size={17} /></div>
                    <h3>{post.title}</h3>
                    <p>{post.body}</p>
                    <div className="post-meta"><span>USER ID</span><strong>{post.userId}</strong></div>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        <section className="explain-section">
          <div><p className="eyebrow">HOW IT WORKS</p><h2>One hook.<br /><em>Three states.</em></h2></div>
          <div className="state-list">
            <div><span className="state-number">01</span><div><strong>data</strong><p>The information returned by the API.</p></div></div>
            <div><span className="state-number">02</span><div><strong>loading</strong><p>A boolean that shows whether the request is in progress.</p></div></div>
            <div><span className="state-number">03</span><div><strong>error</strong><p>Stores an error if the request fails.</p></div></div>
          </div>
        </section>
      </main>

      <footer><a className="brand" href="#">fetchly<span className="brand-dot">.</span></a><span>BUILT WITH REACT + useFetch</span><span>© 2026</span></footer>
    </div>
  );
}

export default App;
