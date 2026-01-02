import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{padding:"10px", background:"#222", color:"#fff", textAlign:"center"}}>
      <h1>Movie Discovery App</h1>
      <nav>
        <Link style={{color:"#fff", margin:"0 10px"}} to="/">Home</Link>
      </nav>
    </header>
  );
}

export default Header;
