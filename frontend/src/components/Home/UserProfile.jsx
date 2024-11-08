import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './Home.css';

const UserStories=()=>{
  return(
  <>
  </>
  );
}
const UserProfile = () => {
  const { storyId } = useParams();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (storyId) {
          const response = await fetch(`http://localhost:8000/story/${storyId}`, {
            method: 'GET',
            credentials: 'include'
          });
          if (response.ok) {
            const data = await response.json();
            setUserData(data.story);
          } else {
            console.error("Failed to fetch profile data");
          }
      }
    };

    fetchProfileData();
  }, [storyId]);

  if (!userData) {
    return <p>Loading...</p>;
  }

  console.log(userData)
  return (
    <div className="userProfileData">
      <h2 id="userName">{userData.author}</h2>
      <div className="profileContainer">
        <div className="userStories">
          <UserStories authorId={userData.authorId}/>
        </div>
        <div className="userProfileBio">
          <img src={userData.avatar_url} alt="Avatar" className="userProfileImage" />
          <h3>{userData.author}</h3>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
