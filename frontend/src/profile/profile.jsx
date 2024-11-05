import { useEffect, useState } from "react";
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
    <div className="profileContainer">
      <div className="options">
        <h2>{userProfileData.username}</h2>
        <div className="followersAndFollowing">
        <p>
          {userProfileData.following.length} Following
        </p>
        <p>
          {userProfileData.followers.length} Followers
        </p>
        </div>
      </div>
      <div className="userProfileBio">
        <img src={userProfileData.avatar_url} alt="Avatar" className="profileImage" />
        <h2>{userProfileData.username}</h2>
      </div>
      {/* <div className="followingList">
        <ul>
          {userProfileData.following.map((follow, index) => (
            <li key={index}>
              <p>{follow.username}</p>
              <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            </li>
          ))}
        </ul>
      </div> */}
    </div>
  )
};

export default Profile;
