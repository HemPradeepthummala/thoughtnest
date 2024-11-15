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
    <div className="profileWrapper">
      <div className="profileHeader">
      <img src={userProfileData.avatar_url} alt="Avatar" className="profileAvatar" />
      <h2 className="profileUsername">{userProfileData.username}</h2>
      </div>
      <div className="profileContainer">
        <div className="options">
          <div className="followingAndFollower">
            <NavLink to={'following'} className="noOfFollowing">{userProfileData.following.length} Following</NavLink>
            <NavLink to={'followers'} className="noOfFollower">{userProfileData.followers.length} Followers</NavLink>
          </div>
           <Outlet context={{ userProfileData }} />
        </div>
      </div >
    </div>
  );
};

export default Profile;
