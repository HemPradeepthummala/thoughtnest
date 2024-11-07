import { useContext, useState } from "react"
import { Data } from "../../App";
import ProfileDropDown from "../DraftAPost/ProfileDropDown";
import '../DraftAPost/newStoryPage.css';

const Profile = () => {
  const [isDisplayDropDown, setIsDisplayDropDown] = useState(false);
  const { responseImage } = useContext(Data);
  return <div onClick={() => setIsDisplayDropDown(!isDisplayDropDown)} className="profile">
    <img src={responseImage} alt="" className="profilePic" />
    {isDisplayDropDown && (<div><ProfileDropDown /></div>)}
  </div>
}

export default Profile;