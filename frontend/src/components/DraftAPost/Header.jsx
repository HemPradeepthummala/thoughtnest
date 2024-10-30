//import React from "react";
import { useState } from 'react';
import ProfileDropDown from "./ProfileDropDown";
const Header = () => {
  const [isDisplayDropDown, setIsDisplayDropDown] = useState(false);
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
        <button className="profile" onClick={() => setIsDisplayDropDown(true)}>profile</button>
        {
          isDisplayDropDown && <ProfileDropDown />
        }
      </div>
    </div>
  );
};

export default Header;