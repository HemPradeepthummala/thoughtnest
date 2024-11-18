import { useOutletContext, NavLink } from "react-router-dom";

const AuthorFollowing = () => {
	const { authorData } = useOutletContext();
	console.log(authorData);
	
	return(
		<div>
      {(authorData.following.length === 0) ?(<p style={{color:'red'}}>0 Following!</p> ):
      (<ul>
        {authorData.following.map((follow, index) => (
          <NavLink to={`/authorProfile/${follow.id}/authorStories`} key={index}><li>
            <img src={follow.avatar_url} alt={follow.username} className="profileImage" />
            <p>{follow.username}</p>
          </li>
          </NavLink>
        ))}
      </ul> ) }
    </div>
	);
};

export default AuthorFollowing;