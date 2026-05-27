import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function PostDetailsPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/posts/${id}`)
      .then(res => res.json())
      .then(data => setPost(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!post) {
    return <div className="container" style={{ color: 'white', textAlign: 'center', marginTop: '100px' }}><h3>Завантаження...</h3></div>;
  }

  return (
    <div className="container" style={{ marginTop: '50px', color: 'white', paddingBottom: '60px' }}>
      <Link to="/" className="btn btn-primary" style={{ marginBottom: '25px', fontWeight: 'bold', textTransform: 'uppercase', fontSize: '13px' }}>
        ← Назад до новин
      </Link>
      
      <div style={{ background: '#141416', padding: '40px', borderRadius: '15px', border: '1px solid #222224' }}>
        <h1 style={{ color: '#0066cc', marginBottom: '25px', fontWeight: 'bold', fontSize: '28px' }}>
          {post.title}
        </h1>
        <p style={{ fontSize: '17px', lineHeight: '1.8', color: '#e5e5ea', marginBottom: '35px' }}>
          {post.body}
        </p>
        
        <div style={{ background: '#09090b', padding: '20px', borderRadius: '10px', border: '1px solid #1c1c1e' }}>
          <p style={{ margin: '0 0 8px 0', color: '#aeaeb2', fontSize: '14px' }}>
            <strong>Автор:</strong> {post.author}
          </p>
          <p style={{ margin: 0, color: '#aeaeb2', fontSize: '14px' }}>
            <strong>Зв'язок:</strong> <span style={{ color: '#0066cc' }}>{post.email}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default PostDetailsPage;