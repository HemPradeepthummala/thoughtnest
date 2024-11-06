import { useContext,useEffect } from "react";
import { Data } from "../App";

const ProfileImage = () => {
	const {setResponse} = useContext(Data)
    useEffect(() => {
    const fetchData = async () => {
        const data = await fetch('http://localhost:8000/user/dashboard',
          {
            method: 'GET',
            credentials: 'include'
          }
        );
        const response = await data.json();
        setResponse(response.avatar_url);
    }
    fetchData();
  }, [ setResponse]);
}
export default ProfileImage;