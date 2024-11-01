import { useContext } from "react"
import { Data } from "../App";

const Profile = () => {
    const {responseImage, setResponse} = useContext(Data)
    console.log(responseImage);
    setResponse(responseImage);
    return <img src={responseImage} alt="" className="profilePic" />
}

export default Profile;