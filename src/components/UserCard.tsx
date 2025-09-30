import React from "react";
import { FaGithubAlt } from "react-icons/fa";
import type { User } from "../types";

const UserCard = ({ user }: { user: User }) => {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.name} />
      <h2>{user.name || user.login}</h2>
      <p className="bio">{user.bio}</p>
      <a
        href={user.html_url}
        className="profile-btn"
        target="_blank"
        rel="noreferrer noopener"
      >
        <FaGithubAlt /> View Github Profile
      </a>
    </div>
  );
};

export default UserCard;
