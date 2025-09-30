import React, { use, useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchGithubUser, searchGithubUser } from "../api/github";
import UserCard from "./UserCard";
import { ToastContainer, toast } from "react-toastify";
import type { User } from "../types";
import "react-toastify/dist/ReactToastify.css";
import RecentSearches from "./RecentSearches";
import { useDebounce } from "use-debounce";
import SuggestionDropdown from "./SuggestionDropdown";

const UserSearch = () => {
  const [username, setUsername] = useState("");
  const [submittedUsername, setSubmittedUsername] = useState("");
  const [recentUsers, setRecentUsers] = useState<string[]>(() => {
    const stored = localStorage.getItem("recentusers");
    return stored ? JSON.parse(stored) : [];
  });
  const [debouncedUsername] = useDebounce(username, 300);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    localStorage.setItem("recentusers", JSON.stringify(recentUsers));
  }, [recentUsers]);

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["users", submittedUsername],
    queryFn: () => fetchGithubUser(submittedUsername),
    enabled: !!submittedUsername,
  });

  const { data: suggestions } = useQuery({
    queryKey: ["github-user-suggestions", debouncedUsername],
    queryFn: () => searchGithubUser(debouncedUsername),
    enabled: debouncedUsername.length > 1,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      toast.error("Please enter a username");
      return;
    }
    setUsername("");
    setSubmittedUsername(username.trim());
    setRecentUsers((prev) => {
      const updated = [trimmed, ...prev.filter((u) => u !== trimmed)].slice(
        0,
        5
      );
      return updated;
    });
  };

  const handleSuggestionClick = (userLogin: string) => {
    setUsername(userLogin);
    setShowSuggestions(false);
    if (submittedUsername !== userLogin) {
      setSubmittedUsername(userLogin);
    } else {
      refetch();
    }
    setRecentUsers((prev) => {
      const updated = [userLogin, ...prev.filter((u) => u !== userLogin)].slice(
        0,
        5
      );
      return updated;
    });
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="form">
        <div className="dropdown-wrapper">
          <input
            type="text"
            placeholder="Enter Github username..."
            value={username}
            onChange={(e) => {
              setShowSuggestions(e.target.value.length > 1);
              setUsername(e.target.value);
            }}
          />
          {showSuggestions && suggestions?.length > 0 && (
            <SuggestionDropdown
              suggestions={suggestions}
              handleSuggestionClick={handleSuggestionClick}
            />
          )}
        </div>

        <button type="submit">Search</button>
      </form>
      {isLoading && <p className="status">Loading...</p>}
      {isError && <p className="error">{error.message}</p>}
      {data && <UserCard user={data} />}
      {recentUsers.length > 0 && (
        <RecentSearches
          recentUsers={recentUsers}
          setSubmittedUsername={setSubmittedUsername}
          setUsername={setUsername}
        />
      )}
      {/* Toast container */}
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default UserSearch;
