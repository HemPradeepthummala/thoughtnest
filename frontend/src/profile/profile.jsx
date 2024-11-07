import { useEffect, useState } from "react";
// import { Outlet, Link } from "react-router-dom";
import './profilePage.css'

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [userProfileData, setUserProfileData] = useState(null);
  useEffect(() => {
    const fetchUserData = async () => {
      const response = await fetch('http://localhost:8000/user/dashboard', {
        method: 'GET',
        credentials: 'include',
      });
      if (response.ok) {
        const data = await response.json();
        setUserData(data);
      }
    };

    fetchUserData();
  }, []);

  useEffect(() => {
    if (userData && userData.id) {
      const fetchProfileData = async () => {
        const response = await fetch(`http://localhost:8000/user/profile/${userData.id}`, {
          method: 'GET',
          credentials: 'include',
        });
        if (response.ok) {
          const data = await response.json();
          setUserProfileData(data);
        }
      };

      fetchProfileData();
    }
  }, [userData]);

  if (!userProfileData) return null;

  return (
    <>
      <h2 id="userName">{userProfileData.username}</h2>
      <div className="profileContainer">
        <div className="options">
          <div className="followingAndFollower">
            <p className="noOfFollowing">{userProfileData.following.length} Following</p>
            <p className="noOfFollower">{userProfileData.followers.length} Followers</p>
          </div>
          {/* <Outlet context={{ userProfileData }} /> */}
        </div>
        <div className="userProfileBio">
          <img src={userProfileData.avatar_url} alt="Avatar" className="profileImage" />
          <p>User Id : {userProfileData.id}</p>
          <h2>{userProfileData.username}</h2>
        </div>
      </div >
    </>
  );
};

export default Profile;
