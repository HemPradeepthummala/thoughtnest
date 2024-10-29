//import React from "react";
const Header = () => {
  return (
    <div className="HeaderOfNewStoryPage">
      <div>
      <h1>Medium</h1>
      <p>Draft</p>
      <p></p>
      </div>
      <div>
      <button className="publish">Publish</button>
      <button className="dots">...</button>
      <button className="profile">profile</button>
      </div>
    </div>
  );
};

export default Header;