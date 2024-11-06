import { useOutletContext } from "react-router-dom";



const Following = () => {
  const { userProfileData } = useOutletContext();

  return (
    <div className="following">
      <ul>
        {userProfileData.following.map((follow, index) => (
          <li key={index}>
            <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            <p>{follow.username}</p>
          </li>
        ))}
      </ul>
    </div>
  )
};

export default Following;