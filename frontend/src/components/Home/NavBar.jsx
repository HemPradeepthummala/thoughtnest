import { useState } from "react";
import Profile from "./Profile";
import { Link } from "react-router-dom";
const NavBar = () => {

  return (
    <div className="navBar">
      <h1 className="title">MEDIUM</h1>
      <input type="search" className="searchBox" placeholder="search" />
      <Link to={'/write'} className="writeButton"><img className="writeImage" src="./src/assects/images/edit.png" />write</Link>
      < Profile />
    </div>
  );
}
export default NavBar;