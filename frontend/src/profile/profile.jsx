import { useEffect, useState } from "react";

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
      <div>
        <h2>{userProfileData.username}</h2>
        <img src={userProfileData.avatar_url} alt="Avatar" />
      </div>
      <h3>{userProfileData.following.length} Following</h3>

      <ul>
        {userProfileData.following.map((follow, index) => (
          <li key={index}>
            <p>{follow.username}</p>
            <img src={follow.avatar_url} alt={follow.username} />
          </li>
        ))}
      </ul>
    </>
  );
};

export default Profile;
