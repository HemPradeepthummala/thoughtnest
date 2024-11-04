import { useContext } from "react"
import {Data} from '../../App'

const Profile = () => {
    const {responseImage} = useContext(Data)
    return <img src={responseImage} alt="" className="profilePic" />
}

export default Profile;