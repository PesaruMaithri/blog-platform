import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from './authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const res = await dispatch(loginUser({ email, password }));
    if (res.meta.requestStatus === 'fulfilled') navigate('/dashboard');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Welcome back</h2>
        <p className="muted">Log in to manage your blogs</p>
        <form onSubmit={onSubmit}>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button className="btn primary" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>
        </form>
        {error && <div className="error">{error}</div>}
        <div className="small">New here? <Link to="/signup">Create account</Link></div>
      </div>
    </div>
  );
}
