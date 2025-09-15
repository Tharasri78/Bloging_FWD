import React from 'react';
import { useNavigate } from 'react-router-dom';

const PostDetails = ({ post }) => {
  const navigate = useNavigate();

  if (!post) return <div>No post to display.</div>;

  return (
    <div style={{
      maxWidth: 400,
      margin: '50px auto',
      padding: 20,
      background: '#f5f7fa',
      borderRadius: 16,
      boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
      textAlign: 'center',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
    }}>
      <h2 style={{ color: '#344055', marginBottom: 20 }}>Posted Details</h2>
      <img
        src={post.image}
        alt="Uploaded"
        width={250}
        style={{
          borderRadius: 20,
          boxShadow: '0 12px 24px rgba(50, 50, 93, 0.25)',
          transition: 'transform 0.3s ease',
          cursor: 'pointer'
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
      />
      <h3 style={{ fontWeight: 'bold', marginTop: 22, marginBottom: 8, color: '#222' }}>
        {post.title}
      </h3>
      <p style={{ fontSize: 16, lineHeight: 1.5, color: '#555' }}>
        {post.description}
      </p>
      <button
        onClick={() => navigate('/create')}
        style={{
          marginTop: 28,
          backgroundColor: '#3b82f6',
          color: '#fff',
          border: 'none',
          borderRadius: 10,
          padding: '12px 25px',
          fontWeight: '600',
          fontSize: 16,
          cursor: 'pointer',
          boxShadow: '0 8px 15px rgba(59,130,246,0.3)',
          transition: 'background-color 0.25s'
        }}
        onMouseEnter={e => e.currentTarget.style.backgroundColor = '#2563eb'}
        onMouseLeave={e => e.currentTarget.style.backgroundColor = '#3b82f6'}
      >
        Create Another Post
      </button>
    </div>
  );
};

export default PostDetails;
