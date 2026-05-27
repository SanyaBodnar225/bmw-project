import React, { useState, useEffect } from 'react';

function App() {
  const [user, setUser] = useState(localStorage.getItem('bmwUser'));
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    fetch('http://localhost:5000/api/posts')
      .then(res => res.json())
      .then(data => setPosts(data))
      .catch(err => console.error("Помилка:", err));
  }, []);

  const handleRegister = () => {
    fetch('http://localhost:5000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password })
    })
    .then(res => res.json())
    .then(data => alert(data.message))
    .catch(() => alert("Помилка при реєстрації"));
  };

  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(posts.length / postsPerPage);

  if (!user) {
    return (
      <div style={{ background: '#0a0a0c', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', fontFamily: 'sans-serif' }}>
        <h1 style={{ color: '#0066cc', fontSize: '48px', marginBottom: '30px' }}>BMW КЛУБ</h1>
        <input onChange={(e) => setLogin(e.target.value)} placeholder="Логін" style={{ padding: '15px', width: '300px', background: '#1a1a1d', border: '1px solid #333', color: '#fff', borderRadius: '5px', marginBottom: '10px' }} />
        <input type="password" onChange={(e) => setPassword(e.target.value)} placeholder="Пароль" style={{ padding: '15px', width: '300px', background: '#1a1a1d', border: '1px solid #333', color: '#fff', borderRadius: '5px', marginBottom: '20px' }} />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => { localStorage.setItem('bmwUser', login); setUser(login); }} style={{ padding: '15px 30px', background: '#0066cc', border: 'none', color: '#fff', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>УВІЙТИ</button>
          <button onClick={handleRegister} style={{ padding: '15px 30px', background: 'transparent', border: '1px solid #0066cc', color: '#0066cc', cursor: 'pointer', borderRadius: '5px', fontWeight: 'bold' }}>РЕЄСТРАЦІЯ</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#0a0a0c', minHeight: '100vh', color: '#e0e0e0', padding: '40px', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #0066cc', paddingBottom: '20px', marginBottom: '40px' }}>
        <h1>BMW <span style={{ color: '#0066cc' }}>NEWS</span></h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <span style={{ color: '#fff' }}> <strong>{user}</strong></span>
          <button onClick={() => { localStorage.clear(); window.location.reload(); }} style={{ background: '#1a1a1d', color: '#fff', border: '1px solid #0066cc', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px' }}>Вийти</button>
        </div>
      </header>

      {selectedPost ? (
        <div style={{ padding: '40px', background: '#141417', borderRadius: '15px', border: '1px solid #222', maxWidth: '800px', margin: '0 auto' }}>
          <button onClick={() => setSelectedPost(null)} style={{ background: 'none', border: 'none', color: '#0066cc', cursor: 'pointer', marginBottom: '20px' }}>← НАЗАД</button>
          <h1 style={{ color: '#ffffff', fontSize: '36px' }}>{selectedPost.title}</h1>
          
          <div style={{ margin: '20px 0', padding: '15px', background: '#1a1a1d', borderRadius: '8px', borderLeft: '4px solid #0066cc' }}>
            <p style={{ color: '#fff', margin: '0' }}><strong>Автор:</strong> {selectedPost.author}</p>
            <p style={{ color: '#aaa', margin: '5px 0 0 0' }}><strong>Email:</strong> {selectedPost.email}</p>
          </div>

          <p style={{ fontSize: '20px', lineHeight: '1.8', color: '#b0b0b0' }}>{selectedPost.fullBody}</p>
        </div>
      ) : (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
            {currentPosts.map(p => (
              <div key={p.id} style={{ background: '#141417', padding: '25px', borderRadius: '15px', border: '1px solid #222' }}>
                <h3 style={{ color: '#fff', fontSize: '22px' }}>{p.title}</h3>
                <p style={{ color: '#888' }}>{p.body}</p>
                <button onClick={() => setSelectedPost(p)} style={{ background: '#0066cc', color: '#fff', border: 'none', padding: '12px 24px', cursor: 'pointer', borderRadius: '5px' }}>ЧИТАТИ ДАЛІ</button>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            {[...Array(totalPages)].map((_, i) => (
              <button key={i} onClick={() => setCurrentPage(i + 1)} style={{ margin: '0 5px', padding: '10px 20px', background: currentPage === i + 1 ? '#0066cc' : '#1a1a1d', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>{i + 1}</button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
export default App;