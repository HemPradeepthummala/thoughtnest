import  { useState, useRef, useEffect } from 'react';
import Profile from '../Home/Profile';

const Header = ({isSaved}) => {
  return (
    <div className="HeaderOfNewStoryPage">
      <div>
        <h1>Medium</h1>
        <p>Draft {isSaved}</p>
      </div>
      <div>
        <button className="publish">Publish</button>
        <p className="dots"><img src="./src/assects/images/more.png" className="threeDots" alt="More Options" /></p>
        <p><img src="./src/assects/images/bell.png" className="bellIcon" alt="Notification Bell" /></p>
        <Profile></Profile>
      </div>
    </div>
  );
};

export default Header;
