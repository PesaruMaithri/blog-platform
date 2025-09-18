import React, { useState } from "react";
import { useSelector } from "react-redux";
import "./Profile.scss";

export default function Profile() {
  const { user } = useSelector((s) => s.auth);
  const [bio, setBio] = useState(user?.bio || "");

  return (
    <div className="profile">
      <h1>👤 Edit Profile</h1>
      <form>
        <label>Name</label>
        <input type="text" defaultValue={user?.name} />

        <label>Email</label>
        <input type="email" defaultValue={user?.email} disabled />

        <label>Bio</label>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} />

        <button type="submit">💾 Save</button>
      </form>
    </div>
  );
}
