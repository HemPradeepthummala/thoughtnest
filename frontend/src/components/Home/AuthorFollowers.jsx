import { useOutletContext, NavLink } from "react-router-dom";

const AuthorFollowers = () => {
  const { authorData } = useOutletContext();
  return (
    <div className="follower">
      {(authorData.followers.length === 0 )? ( <p style={{color:'red'}}>0 Followers!</p> ):(
      <ul>
        {authorData.followers.map((follower, index) => (
          <NavLink to={`/userProfile/${follower.id}` } key={index}><li>
            <img src={follower.avatar_url} alt={follower.username} className="profileImage" />
            <p>{follower.username}</p>
          </li>
          </NavLink>
        ))}
      </ul> ) }
    </div>
  )
};

export default AuthorFollowers;