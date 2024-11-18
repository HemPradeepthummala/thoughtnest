import { useOutletContext, useNavigate } from "react-router-dom";
import { getDate } from "./DashBoardStory";
import { ViewsData } from "./DashBoardStory";

const AuthorStories = () => {
  const { authorData } = useOutletContext();
	const navigate = useNavigate();
	const handleOnClick = (story) => {
		navigate(`/displayStory/${story.id}`);
	};
	return(
		<div className="profileContent">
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
			</div>
	);
};

export default AuthorStories;