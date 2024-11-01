import  { useState, useRef, useEffect } from 'react';
import ProfileDropDown from './ProfileDropDown';
 import Profile from '../../Home/Profile';

const Header = () => {
  
  const [isDisplayDropDown, setIsDisplayDropDown] = useState(false);
  const dropdownRef = useRef(null);
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDisplayDropDown(false);
    }
  };
  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  return (
    <div className="HeaderOfNewStoryPage">
      <div>
        <h1>Medium</h1>
        <p>Draft </p>
      </div>
      <div>
        <button className="publish">Publish</button>
        <p className="dots"><img src="./src/components/DraftAPost/more.png" className="threeDots" alt="More Options" /></p>
        <p><img src="./src/components/DraftAPost/bell.png" className="bellIcon" alt="Notification Bell" /></p>
        <Profile className="profile" onClick={() => setIsDisplayDropDown(true)}></Profile>
        {isDisplayDropDown && (<div ref={dropdownRef}><ProfileDropDown /></div>)}
      </div>
    </div>
  );
};

export default Header;
