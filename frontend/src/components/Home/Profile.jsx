import { useContext, useState, useRef, useEffect } from "react"
import { Data } from "../../App";
import ProfileDropDown from "../DraftAPost/ProfileDropDown";
import '../DraftAPost/newStoryPage.css';

const Profile = () => {
  const dropdownRef = useRef(null);
  const [isDisplayDropDown, setIsDisplayDropDown] = useState(false);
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
  const { responseImage } = useContext(Data);
  return <div onClick={() => setIsDisplayDropDown(!isDisplayDropDown)} className="profile">
    <img src={responseImage} alt="" className="profilePic" />
    {isDisplayDropDown && (<div ref={dropdownRef}><ProfileDropDown /></div>)}
  </div>
}

export default Profile;