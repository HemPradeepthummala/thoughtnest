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
        <p className="dots"><img src="./src/components/DraftAPost/more.png" className="threeDots"></img></p>
        <p><img src="./src/components/DraftAPost/bell.png" className="bellIcon"></img></p>
        <button className="profile">profile</button>
      </div>
    </div>
  );
};

export default Header;