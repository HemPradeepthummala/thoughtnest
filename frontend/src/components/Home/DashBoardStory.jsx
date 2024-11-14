import { NavLink, useNavigate } from "react-router-dom";
import moment from 'moment';
import DOMParserReact from 'dom-parser-react';
import { useEffect, useState } from "react";
// import { DisplayData } from "./DisplayStory";
// import ResponseCount from "./Responses/ResponseCount";
// import Claps from "./clapFeature/claps";


export const getDate = (date) => {
  return moment(date).fromNow();
};

const ViewsData = ({storyId}) => {
  const [views, setViews] = useState('');
  // const [claps, setClaps] = useState('');
  // const [response, setResponses] = useState('');
  useEffect(()=>{
    const fetchStory = async () => {
      const storydata = await fetch(`http://localhost:8000/story/${storyId}/responses`, {
        method: 'Get',
        credentials: 'include'
      })
      const storyResponse = await (await storydata).json();
      setViews(storyResponse.story.views);
      // setClaps(setResponses.story.clapsCount);
      // console.log(setResponses.story.clapsCount);

      // setResponses(storyResponse.story.responseCount);
    }
    fetchStory();
  },[])
  return(
    <div className="storyViewsDiv">
      <svg width="30px" height="21px" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path fill="#000000" d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 1 1 0 448 224 224 0 0 1 0-448zm0 64a160.192 160.192 0 0 0-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"/></svg>
     <h3>{(views === 0 ) ? '' : Math.floor(views / 2) }</h3>
     {/* <h2>{claps}</h2>
     <h2>{response}</h2> */}
      </div>
  )
}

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
          {/* <DisplayData storyId ={story.id}  /> */}
          <div className="viewsAndPublish">
          <ViewsData storyId ={story.id}/>
          <p className="Data">Published on: {getDate(story.published_at)}</p>
          </div>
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
