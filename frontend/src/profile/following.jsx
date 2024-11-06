import { useOutletContext } from "react-router-dom";



const Following = () => {
  const { userProfileData } = useOutletContext();

  return (
    <div className="following">
      {userProfileData.following !== null ?
      <ul>
        {userProfileData.following.map((follow, index) => (
          <li key={index}>
            <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            <p>{follow.username}</p>
          </li>
        ))}
      </ul> : <p style={{color:'red'}}>0 Following!</p> }
    </div>
  )
};

export default Following;