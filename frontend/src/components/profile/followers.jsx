import { useOutletContext } from "react-router-dom";
import { NavLink } from "react-router-dom";


const Follower = () => {
  const { userProfileData } = useOutletContext();
  return (
    <div className="follower">
      {(userProfileData.followers.length === 0 )? ( <p style={{color:'red'}}>0 Followers!</p> ):(
      <ul>
        {userProfileData.followers.map((follower, index) => (
          <NavLink to={`/authorProfile/${follower.id}/authorStories` } key={index}><li>
            <img src={follower.avatar_url} alt={follower.username} className="profileImage" />
            <p>{follower.username}</p>
          </li>
          </NavLink>
        ))}
      </ul> ) }
    </div>
  )
};

export default Follower;