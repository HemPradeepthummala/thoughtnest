import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import './Home.css';
// import DOMParserReact from 'dom-parser-react';

// const UserStories = ({ authorStories }) => {
//   console.log(authorStories);
//   return (
//     <>
//       {

//       }
//     </>
//   );
// }
const UserProfile = () => {
  const { storyId } = useParams();
  const [userData, setUserData] = useState(null);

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

  console.log(userData)
  return (
    <div className="userProfileData">
      <h2 id="userName">{userData.username}</h2>
      <div className="profileContainer">
        <div className="userStories">
          <p>Stories</p>
          {/* <UserStories authorStories={userData.stories} /> */}
         { userData.stories.map((story )=> {
        <h2>{story.title}</h2>
        { console.log(story.title); }
        // {
        //   Array.isArray(story.content) && story.content.length > 0 ? (
        //     <p><DOMParserReact source={story.content[0].data.text} /></p>
        //   ) : null
        // }
     })}
      {/* {
          Array.isArray(userData.stories[0].content) && userData.stories[0].content[0] !== null ? (
            <p><DOMParserReact source={userData.stories[0].content[0].data.text} /></p>
          ) : null
      } */}
        </div>
        <div className="userProfileBio">
          <img src={userData.avatar_url} alt="Avatar" className="userProfileImage" />
          <h3>{userData.username}</h3>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
