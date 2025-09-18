import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyPosts } from "../features/posts/postsSlice";
import PostCard from "../components/PostCard.jsx";
import "./Dashboard.scss";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { my } = useSelector((s) => s.posts);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => { dispatch(fetchMyPosts()); }, [dispatch]);

  return (
    <div className="dashboard">
      <h1>👋 Hello, {user?.name}</h1>
      <p>Manage your posts, stats, and profile here.</p>

      <div className="stats">
        <div className="card">{my.length} <span>Posts</span></div>
        <div className="card">— <span>Likes</span></div>
        <div className="card">— <span>Comments</span></div>
      </div>

      <h2>Your Posts</h2>
      <div className="posts">
        {my.map((p) => <PostCard key={p._id} post={p} />)}
      </div>
    </div>
  );
}
