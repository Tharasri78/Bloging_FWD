import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const [form, setForm] = useState({ username: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.username || !form.password || !form.confirm) {
      setError('All fields required');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }
    
    navigate('/login');
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
      <input type="password" name="password" placeholder="Create Password" value={form.password} onChange={handleChange} required />
      <input type="password" name="confirm" placeholder="Confirm Password" value={form.confirm} onChange={handleChange} required />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <button type="submit">Signup</button>
      <p>
        Already have an account? <span onClick={() => navigate('/login')} style={{ color: 'blue', cursor: 'pointer' }}>Login</span>
      </p>
    </form>
  );
}
