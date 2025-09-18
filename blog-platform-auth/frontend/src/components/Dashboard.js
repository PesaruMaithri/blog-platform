import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import PostModal from '../components/PostModal';
import { fetchPosts, createPost, updatePost, deletePost } from '../features/posts/postsSlice';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const posts = useSelector(s => s.posts.items || []);
  const loading = useSelector(s => s.posts.loading);
  const { user } = useSelector(s => s.auth);

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  function openCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  function handleSave(payload) {
    if (editing) {
      dispatch(updatePost({ id: editing.id, data: payload }));
    } else {
      dispatch(createPost(payload));
    }
    setModalOpen(false);
  }

  function handleEdit(post) {
    setEditing(post);
    setModalOpen(true);
  }

  function handleDelete(id) {
    if (window.confirm('Delete this post?')) dispatch(deletePost(id));
  }

  return (
    <>
      <Navbar />
      <div className="container dashboard">
        <header className="dashboard-header">
          <div>
            <h1>Hello, {user?.name || 'Writer'} 👋</h1>
            <p className="muted">Manage your posts, stats and profile here.</p>
          </div>
          <div>
            <button className="btn primary" onClick={openCreate}>+ New Post</button>
          </div>
        </header>

        <section className="stats-row">
          <div className="stat">
            <h3>{posts.length}</h3>
            <p>Posts</p>
          </div>
          <div className="stat">
            <h3>—</h3>
            <p>Likes</p>
          </div>
          <div className="stat">
            <h3>—</h3>
            <p>Comments</p>
          </div>
        </section>

        <section className="posts-grid">
          {loading && <div>Loading posts...</div>}
          {!loading && posts.length === 0 && <div className="empty">No posts yet — create your first post!</div>}
          {posts.map(p => (
            <PostCard key={p.id} post={p} onEdit={handleEdit} onDelete={handleDelete} />
          ))}
        </section>
      </div>

      <PostModal
        open={modalOpen}
        initial={editing}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
      />
    </>
  );
}
