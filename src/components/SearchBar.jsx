import React from "react";

function SearchBar({ query, onQueryChange }) {
  return (
    <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Search for a country..."
        value={query}
        onChange={(e) => {
          console.log("Typing:", e.target.value); // DEBUG
          onQueryChange(e.target.value);
        }}
        style={{ padding: "10px", width: "300px" }}
      />
    </div>
  );
}

export default SearchBar;