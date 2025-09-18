import React from 'react';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="hero">
        <div className="hero-inner container">
          <h1>Write. Publish. Share.</h1>
          <p className="muted">A minimal blogging platform — create posts, manage drafts, and share your story.</p>
          <div style={{ marginTop: 18 }}>
            <a className="btn primary" href="/signup">Get started</a>
            <a style={{ marginLeft: 12 }} className="btn hollow" href="/login">Login</a>
          </div>
        </div>
      </div>
    </>
  );
}
