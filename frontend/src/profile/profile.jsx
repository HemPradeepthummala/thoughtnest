import { useEffect } from "react";

const Profile = () => {
useEffect( () => {
  const fetchData = async () => {
  const response = await fetch('http://localhost:8000/user/profile/172028805',{
    method: "GET",
    credentials: "include",
  })
  const data = await response.json();
  console.log(data);
  }
  fetchData();
},[])

}


export default Profile;
