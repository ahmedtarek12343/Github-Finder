import React from "react";
import type { User } from "../types";
import { FaClock, FaUser } from "react-icons/fa";
import { useQueryClient } from "@tanstack/react-query";
import { fetchGithubUser } from "../api/github";

type userProps = {
  recentUsers: string[];
  setSubmittedUsername: (username: string) => void;
  setUsername: (username: string) => void;
};

const RecentSearches = ({
  recentUsers,
  setSubmittedUsername,
  setUsername,
}: userProps) => {
  const queryClient = useQueryClient();

  return (
    <div className="recent-searches">
      <div className="recent-header">
        <FaClock />
        <h3>Recent Searches</h3>
      </div>
      <ul>
        {recentUsers.map((user) => (
          <li key={user}>
            <button
              onClick={() => {
                setSubmittedUsername(user);
                setUsername(user);
              }}
              onMouseEnter={() => {
                queryClient.prefetchQuery({
                  queryKey: ["users", user],
                  queryFn: () => fetchGithubUser(user),
                });
              }}
            >
              <FaUser className="user-icon" />
              {user}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentSearches;
