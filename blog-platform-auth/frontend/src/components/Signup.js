import React, { useState } from 'react';

export default function Signup({ setToken }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Failed');
      setToken(data.token);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="form">
      <h2>Create account</h2>
      <label>Name</label>
      <input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" />
      <label>Email</label>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" />
      <label>Password</label>
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Choose a password" />
      <button type="submit" className="btn" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
