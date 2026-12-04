import { useEffect, useMemo, useRef, useState } from 'react';
import Hero3D from './Hero3D.jsx';

const GENRES = ['All', 'Sci-Fi', 'Fantasy', 'Thriller', 'Animation', 'Romance', 'Action', 'Comedy'];

function TiltCard({ movie, onOpen }) {
  const ref = useRef();
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    ref.current.style.transform = `perspective(700px) rotateY(${x * 18}deg) rotateX(${-y * 18}deg) scale(1.04)`;
  };
  const reset = () => (ref.current.style.transform = '');
  return (
    <div className="card" ref={ref} onMouseMove={move} onMouseLeave={reset} onClick={() => onOpen(movie)}
      style={{ '--c': movie.color }}>
      <div className="poster"><span>{movie.title}</span></div>
      <div className="meta">
        <strong>{movie.title}</strong>
        <small>{movie.year} · {movie.genre}</small>
        <em>★ {movie.rating || '–'} <small>({movie.ratingCount})</small></em>
      </div>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [q, setQ] = useState('');
  const [genre, setGenre] = useState('All');
  const [selected, setSelected] = useState(null);
  const [viewers, setViewers] = useState(1);
  const [feed, setFeed] = useState([]);
  const ws = useRef(null);

  const pushFeed = (text) => {
    const id = Date.now() + Math.random();
    setFeed((f) => [...f.slice(-3), { id, text }]);
    setTimeout(() => setFeed((f) => f.filter((x) => x.id !== id)), 4000);
  };

  useEffect(() => {
    fetch('/api/movies').then((r) => r.json()).then(setMovies);
    const proto = location.protocol === 'https:' ? 'wss' : 'ws';
    const host = import.meta.env.DEV ? 'localhost:5000' : location.host;
    const socket = new WebSocket(`${proto}://${host}/ws`);
    ws.current = socket;
    socket.onmessage = (e) => {
      const m = JSON.parse(e.data);
      if (m.type === 'viewers') setViewers(m.count);
      if (m.type === 'watching') pushFeed(`👀 Someone is viewing "${m.title}"`);
      if (m.type === 'movie:new') { setMovies((l) => [m.movie, ...l]); pushFeed(`🎬 New movie: ${m.movie.title}`); }
      if (m.type === 'movie:rated') {
        setMovies((l) => l.map((x) => (x._id === m.movie._id ? m.movie : x)));
        setSelected((s) => (s && s._id === m.movie._id ? m.movie : s));
        pushFeed(`⭐ "${m.movie.title}" got a ${m.score}-star rating`);
      }
    };
    return () => socket.close();
  }, []);

  const open = (m) => {
    setSelected(m);
    ws.current?.readyState === 1 && ws.current.send(JSON.stringify({ type: 'watching', title: m.title }));
  };

  const rate = (score) =>
    fetch(`/api/movies/${selected._id}/rate`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ score })
    });

  const list = useMemo(() => movies.filter((m) =>
    (genre === 'All' || m.genre === genre) && m.title.toLowerCase().includes(q.toLowerCase())), [movies, q, genre]);

  return (
    <>
      <header className="nav">
        <h1>Cine<span>Sphere</span></h1>
        <div className="live"><i /> {viewers} online</div>
      </header>

      <section className="hero">
        {movies.length > 0 && <Hero3D movies={movies} onPick={open} />}
        <div className="hero-text">
          <h2>Discover. Rate. Watch live.</h2>
          <p>Click a floating poster in the 3D ring.</p>
        </div>
      </section>

      <main>
        <div className="filters">
          <input placeholder="Search movies…" value={q} onChange={(e) => setQ(e.target.value)} />
          <div className="chips">
            {GENRES.map((g) => (
              <button key={g} className={g === genre ? 'on' : ''} onClick={() => setGenre(g)}>{g}</button>
            ))}
          </div>
        </div>
        <div className="grid">
          {list.map((m) => <TiltCard key={m._id} movie={m} onOpen={open} />)}
          {!list.length && <p className="empty">No movies found.</p>}
        </div>
      </main>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()} style={{ '--c': selected.color }}>
            <button className="x" onClick={() => setSelected(null)}>×</button>
            <div className="poster big"><span>{selected.title}</span></div>
            <div className="info">
              <h3>{selected.title}</h3>
              <small>{selected.year} · {selected.genre} · Dir. {selected.director}</small>
              <p>{selected.description}</p>
              <div className="score">★ {selected.rating || '–'} <small>from {selected.ratingCount} ratings</small></div>
              <div className="stars">
                {[1, 2, 3, 4, 5].map((s) => <button key={s} onClick={() => rate(s)}>{s}★</button>)}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="toasts">{feed.map((f) => <div key={f.id}>{f.text}</div>)}</div>
    </>
  );
}
