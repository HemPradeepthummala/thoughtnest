import { useEffect, useState } from "react";
import './profilePage.css'

const Profile = () => {
  const [userData, setUserData] = useState(null);
  const [userProfileData, setUserProfileData] = useState(null);
  const [showFollowing, setShowFollowing] = useState(false);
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

  const handleShowFollowing = () => {
    setShowFollowing(true);
  };

  if (!userProfileData) return null;

  return (
    <div className="profileContainer">
      <div className="userProfileBio">
      <img src={userProfileData.avatar_url} alt="Avatar" className="profileImage" />
        <h2>{userProfileData.username}</h2>
      </div>
      <div className="options">
        <button onClick={handleShowFollowing}>
          {userProfileData.following.length} Following
        </button>
      </div>
      {showFollowing && (
        <div className="followingList">
          <ul>
            {userProfileData.following.map((follow, index) => (
              <li key={index}>
                <p>{follow.username}</p>
                <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
};

export default Profile;
