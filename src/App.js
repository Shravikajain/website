import React, { useState, useEffect } from 'react';
import './App.css';

const INSTAGRAM_USERNAME = "artnest_1";
const API = "http://127.0.0.1:8000";  // ✅ Full backend URL so image paths resolve correctly

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    console.log("Fetching products from:", `${API}/products`);
    fetch(`${API}/products`)
      .then(r => {
        console.log("Response status:", r.status, r.ok);
        if (!r.ok) throw new Error(`Server error: ${r.status}`);
        return r.json();
      })
      .then(data => {
        console.log("Parsed API Response:", data);
        if (!Array.isArray(data)) {
          console.warn("API returned non-array:", typeof data, data);
          setProducts([]);
        } else {
          console.log("Setting products:", data.length, "items");
          setProducts(data);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleBuy = (productName) => {
    const msg = encodeURIComponent(`Hi! I'm interested in buying "${productName}" 🎨`);
    window.open(`https://ig.me/m/${INSTAGRAM_USERNAME}?text=${msg}`, '_blank');
  };

  // ✅ Helper: ensures image URLs are always absolute
  const resolveImageUrl = (url) => {
    if (!url) return 'https://placehold.co/600x500/f5f0ea/999?text=No+Image';
    if (url.startsWith('http://') || url.startsWith('https://')) return url;
    // Relative path like /images/uuid.jpg → prefix with backend base URL
    return `${API}${url}`;
  };

  return (
    <div className="page">
      <div className="grain" />

      <header className="hero">
        <img src="/artnest_logo.png" alt="ArtNest_1" className="hero-logo" />
        <p className="hero-sub">Each piece is one of a kind.<br />See something you love? Reach out on Instagram.</p>
      </header>

      {loading && (
        <div className="loader-wrap">
          <span className="loader" />
        </div>
      )}

      {error && (
        <div className="error-banner">
          <strong>Could not connect to server.</strong>
          <p>Make sure your FastAPI backend is running on port 8000.</p>
          <code>{error}</code>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="empty">
          <p>No pieces available right now.</p>
          <p className="empty-hint">Upload products via <strong>POST /products</strong> using the FastAPI docs at <code>http://127.0.0.1:8000/docs</code></p>
        </div>
      )}

      <main className="gallery">
        {products.map((p, i) => (
          <article
            key={p.id}
            className="card"
            style={{ animationDelay: `${i * 0.08}s` }}
          >
            <div className="card__img-wrap">
              <img
                src={resolveImageUrl(p.image_url)}  // ✅ Always resolves to full URL
                alt={p.name}
                className="card__img"
                onError={e => {
                  e.target.src = 'https://placehold.co/600x500/f5f0ea/999?text=No+Image';
                }}
              />
              <div className="card__overlay">
                <button className="card__cta" onClick={() => handleBuy(p.name)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="18" height="18">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                  Message to Buy
                </button>
              </div>
            </div>
            <div className="card__info">
              <div className="card__meta">
                <h2 className="card__name">{p.name}</h2>
                <span className="card__price">₹{parseFloat(p.price).toFixed(2)}</span>
              </div>
              <p className="card__desc">{p.description}</p>
            </div>
          </article>
        ))}
      </main>

      <footer className="footer">
        <p>
          All pieces are handmade &amp; sold via Instagram DM &nbsp;·&nbsp;
          <a href={`https://instagram.com/${INSTAGRAM_USERNAME}`} target="_blank" rel="noreferrer">
            @{INSTAGRAM_USERNAME}
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;