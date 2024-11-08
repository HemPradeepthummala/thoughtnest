import { useOutletContext } from "react-router-dom";


const Follower = () => {
  const { userProfileData } = useOutletContext();
  return (
    <div className="follower">
      {(userProfileData.followers.length === 0 )? ( <p style={{color:'red'}}>No Followers!</p> ):(
      <ul>
        {userProfileData.followers.map((follower, index) => (
          <li key={index}>
            <img src={follower.avatar_url} alt={follower.username} className="profileImage" />
            <p>{follower.username}</p>
          </li>
        ))}
      </ul> ) }
    </div>
  )
};

export default Follower;