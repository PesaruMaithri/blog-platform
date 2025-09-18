import React from "react";
import "./PostCard.scss";

export default function PostCard({ post }) {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <p>{post.content.slice(0, 120)}...</p>
      <div className="post-footer">
        <span>✍️ {post.author?.name}</span>
      </div>
    </div>
  );
}
