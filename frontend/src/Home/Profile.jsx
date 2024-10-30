import { useContext } from "react"
import { ProfilePic } from "./profilecontext";

const Profile = () => {
    const {responseImage, setResponse} = useContext(ProfilePic)
    console.log(responseImage);
    setResponse(responseImage);
    return <img src={responseImage} alt="" className="profilePic" />
}

export default Profile;