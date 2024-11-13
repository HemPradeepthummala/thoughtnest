import { NavLink, useNavigate } from "react-router-dom";
import moment from 'moment';
import DOMParserReact from 'dom-parser-react'
// import ResponseCount from "./Responses/ResponseCount";
// import Claps from "./clapFeature/claps";

export const getDate = (date) => {
  return moment(date).fromNow();
};

const DashBoardStory = ({ story }) => {

  const navigate = useNavigate();

  const handleOnClick = (story) => {
    navigate(`/displayStory/${story.id}`);
  };

  return (
    <>
      <div className='Story' >
        <AuthorData data={story} />
        <div onClick={() => { handleOnClick(story) }}>
          <h2 className="storyTitle">{story.title}</h2>
          {Array.isArray(story.content) && story.content.length > 0 ? (
            <p className='intro'><DOMParserReact source={story.content[0].data.text} /></p>
          ) : null}
          {/* <div className="storyFooter">
            <ResponseCount storyId={story.id} />
            <Claps storyId = {story.id} />
          </div> */}
          <h3 className="Date">{getDate(story.published_at)}</h3>
        </div>
      </div>
    </>
  );
};

export const AuthorData = ({ data }) => {
  const url = `https://avatars.githubusercontent.com/u/${data.authorId || data.author_id}?v=4`;
  return (
    <div className='authorData authorflex'>
      <NavLink to={`/userProfile/${data.authorId || data.author_id}`} className="authorDetails">
        <img src={data.avatar_url || url} alt='' className="profilePi" />
        <h3 className="author">{data.author}</h3>
      </NavLink>
      </div>
  );
};

export default DashBoardStory;
