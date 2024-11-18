import { useOutletContext } from "react-router-dom";
import { NavLink } from "react-router-dom";



const Following = () => {
  const { userProfileData } = useOutletContext();

  return (
    <div className="following">
      {(userProfileData.following.length === 0) ?(<p style={{color:'red'}}>0 Following!</p> ):
      (<ul>
        {userProfileData.following.map((follow, index) => (
          <NavLink to={`/authorProfile/${follow.id}/authorStories`} key={index}><li>
            <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            <p>{follow.username}</p>
          </li>
          </NavLink>
        ))}
      </ul> ) }
    </div>
  )
};

export default Following;