import React from "react";
import type { User } from "../types";

type SuggestionDropdownProps = {
  suggestions: User[];
  handleSuggestionClick: (userLogin: string) => void;
};

const SuggestionDropdown = ({
  suggestions,
  handleSuggestionClick,
}: SuggestionDropdownProps) => {
  return (
    <ul className="suggestions">
      {suggestions.slice(0, 5).map((user: User) => (
        <li key={user.login} onClick={() => handleSuggestionClick(user.login)}>
          <img src={user.avatar_url} alt={user.name} className="avatar-xs" />
          <p>{user.login}</p>
        </li>
      ))}
    </ul>
  );
};

export default SuggestionDropdown;
