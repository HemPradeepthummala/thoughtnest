import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import './Home.css';

const UserProfile = () => {
  const navigate = useNavigate();
  const { storyId } = useParams();
  const [userData, setUserData] = useState(null);
  const handleOnClick = (story) => {
    navigate(`/displayStory/${story.id}`);
  };
  useEffect(() => {
    const fetchProfileData = async () => {
      if (storyId) {
        const response = await fetch(`http://localhost:8000/user/profile/${storyId}`, {
          method: 'GET',
          credentials: 'include'
        });
        if (response.ok) {
          const data = await response.json();
          setUserData(data);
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

  return (
    <div className="profileWrapper">
      <div className="profileHeader">
        <img src={userData.avatar_url} alt="User Avatar" className="profileAvatar" />
        <h2 className="profileUsername">{userData.username}</h2>
      </div>
      <div className="profileContent">
        <div className="storiesList">
          {userData.stories.map((story, index) => (
           <div key={index} onClick={() => { handleOnClick(story) }} className="storyItem">
           <h3 className="userStoryTitle">{story.title}</h3>
              <div className="userStoryBody">
                {/* {story.content.map((contentBlock, index) => ( */}
                  <p dangerouslySetInnerHTML={{ __html: story.content[0].data.text }}></p>
                {/* ))} */}
              </div>
              <p className="storyTimestamp">Published on: {moment(story.published_at).format('MMMM Do YYYY, h:mm:ss a')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
