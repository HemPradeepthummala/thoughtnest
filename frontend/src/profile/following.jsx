import { useOutletContext } from "react-router-dom";



const Following = () => {
  const { userProfileData } = useOutletContext();

  return (
    <div className="following">
      {(userProfileData.following.length === 0) ?(<p style={{color:'red'}}>0 Following!</p> ):
      (<ul>
        {userProfileData.following.map((follow, index) => (
          <li key={index}>
            <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            <p>{follow.username}</p>
          </li>
        ))}
      </ul> ) }
    </div>
  )
};

export default Following;