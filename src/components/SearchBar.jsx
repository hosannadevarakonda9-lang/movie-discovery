import React from "react";

function SearchBar({ search, setSearch }) {
  return (
    <div style={{margin:"20px", textAlign:"center"}}>
      <input
        type="text"
        placeholder="Search movies..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{padding:"8px", width:"300px"}}
      />
    </div>
  );
}

export default SearchBar;
