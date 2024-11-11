import { useEffect, useState } from "react";
import './profilePage.css'
import {Outlet, NavLink } from "react-router-dom";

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
            <NavLink to={'following'} className="noOfFollowing">{userProfileData.following.length} Following</NavLink>
            <NavLink to={'followers'} className="noOfFollower">{userProfileData.followers.length} Followers</NavLink>
          </div>
       <Outlet context={{ userProfileData }} />
        </div>
        <div className="userProfileBio">
          <h2 id="profile">Profile</h2>
          <img src={userProfileData.avatar_url} alt="Avatar" className="userProfileImage" />
          <h3>{userProfileData.username}</h3>
        </div>
      </div >
    </>
  );
};

export default Profile;
