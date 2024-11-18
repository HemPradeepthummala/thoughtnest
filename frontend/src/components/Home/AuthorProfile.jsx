import { useState, useEffect } from "react";
import { useParams, Outlet, NavLink } from "react-router-dom";
// import { getDate } from "./DashBoardStory";
// import { ViewsData } from "./DashBoardStory";
import './Home.css';

const AuthorProfile = () => {
	const { storyId } = useParams();
	const [authorData, setauthorData] = useState(null);
	// const handleOnClick = (story) => {
	// 	navigate(`/displayStory/${story.id}`);
	// };
	useEffect(() => {
		const fetchProfileData = async () => {
			if (storyId) {
				const response = await fetch(`http://localhost:8000/user/profile/${storyId}`, {
					method: 'GET',
					credentials: 'include'
				});
				if (response.ok) {
					const data = await response.json();
					setauthorData(data);
					console.log(data.followers);

				} else {
					console.error("Failed to fetch profile data");
				}
			}
		};

		fetchProfileData();
	}, [storyId]);

	if (!authorData) {
		return <p>Loading...</p>;
	}

	return (
		<div className="profileWrapper">
			<div className="profileHeader">
				<img src={authorData.avatar_url} alt="User Avatar" className="profileAvatar" />
				<h2 className="profileUsername">{authorData.username}</h2>
			</div>
			<div className="userProfileOptions">
				<NavLink to={"authorStories"} className="authorTabs"><h2 >Stories</h2></NavLink>
				<NavLink to={"authorFollowing"} className="authorTabs"><h2 >{authorData.following.length}Following</h2></NavLink>
				<NavLink to={"authorFollowers"} className="authorTabs"><h2>{authorData.followers.length}Followers</h2></NavLink>
			</div>
				<Outlet context={{ authorData }} />
			{/* <div className="profileContent">
				<div className="storiesList">
					{authorData.stories.map((story, index) => (
						<div key={index} onClick={() => { handleOnClick(story) }} className="storyItem">
							<h3 className="userStoryTitle">{story.title}</h3>
							<div className="userStoryBody">
								{story.content.map((contentBlock, index) => (
									<p key={index} dangerouslySetInnerHTML={{ __html: contentBlock.data.text }}></p>
								))}
							</div>
							<div className="fast">
								<ViewsData storyId={story.id} />
								<p className="storyTimestamp">Published on: {getDate(story.published_at)}</p>
							</div>
						</div>
					))}
				</div>
			</div> */}
		</div>
	);
};

export default AuthorProfile;
