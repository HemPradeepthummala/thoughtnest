import { useContext, useState, useRef, useEffect } from "react"
import { Data } from "../../App";
import ProfileDropDown from "../DraftAPost/ProfileDropDown";
import '../DraftAPost/newStoryPage.css';

const Profile = () => {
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
    const [isDisplayDropDown, setIsDisplayDropDown] = useState(false);
    const { responseImage } = useContext(Data)
    // setResponse(responseImage);
    console.log(responseImage);
    return <div onClick={() => setIsDisplayDropDown(true)} className="profile">
        <img src={responseImage} alt="" className="profilePic" />
        {isDisplayDropDown && (<div ref={dropdownRef}><ProfileDropDown /></div>)}
    </div>
}
export default Profile;