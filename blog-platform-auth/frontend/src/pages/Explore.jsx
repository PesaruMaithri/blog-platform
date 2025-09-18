import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts } from "../features/posts/postsSlice";
import PostCard from "../components/PostCard";

export default function Explore() {
  const dispatch = useDispatch();
  const { all } = useSelector((s) => s.posts);

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div className="explore">
      <h1>🌍 Explore Blogs</h1>
      <div className="posts">
        {all.map((p) => <PostCard key={p._id} post={p} />)}
      </div>
    </div>
  );
}
