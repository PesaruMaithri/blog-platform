import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signupUser } from './authSlice';
import { useNavigate, Link } from 'react-router-dom';

export default function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(s => s.auth);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    const res = await dispatch(signupUser({ name, email, password }));
    if (res.meta.requestStatus === 'fulfilled') navigate('/dashboard');
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Create account</h2>
        <p className="muted">Start writing today</p>
        <form onSubmit={onSubmit}>
          <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)} required />
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button className="btn primary" disabled={loading}>{loading ? 'Creating...' : 'Sign up'}</button>
        </form>
        {error && <div className="error">{error}</div>}
        <div className="small">Already have an account? <Link to="/login">Login</Link></div>
      </div>
    </div>
  );
}
