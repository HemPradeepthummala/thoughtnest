import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthorData } from "./DashBoardStory";
import DOMParserReact from 'dom-parser-react';
import ClapCount from "./clapFeature/clapCount";
import ResponseCount from "./Responses/ResponseCount";
import CoverImage from "../DraftAPost/coverImage";

const Content = ({ content }) => {
  return content.map((contentData, index) =>
    <div className="storyData" key={index}>
      <div className={`storycontent ${contentData.type}`}>
        <DOMParserReact source={
          (contentData.type === 'header' && `<h${contentData.data.level}>${contentData.data.text}</h${contentData.data.level}>`) ||
          (contentData.type === 'delimiter' && `<p class=delimiter>***</p>`) ||
          (contentData.type === 'code' && `<pre class=codeBlock><code>${contentData.data.code}</code></pre>`) ||
          contentData.data.text
        } />
      </div>
    </div>
  )
};

const handleCopy = (setCopy, storyId) => {
  const url = `${window.location.origin}/displayStory/${storyId}`;
  navigator.clipboard.writeText(url)
    .then(() => setCopy(true))
    .then(() => setTimeout(() => {
      setCopy(false);
    }, 1000))
};

export const DisplayData = ({storyId, story}) => {
  const [copy, setCopy] = useState(false);
  const [click, setClick] = useState(false);
  return(
    <div >
    <div className="positionOfStory" >
      {<ClapCount story={story} />}
      {<ResponseCount storyId={storyId} clicked={click} setClick={setClick} />}
      <div className="viewsDiv">
      <svg width="30px" height="21px" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg"><path fill="#000000" d="M512 160c320 0 512 352 512 352S832 864 512 864 0 512 0 512s192-352 512-352zm0 64c-225.28 0-384.128 208.064-436.8 288 52.608 79.872 211.456 288 436.8 288 225.28 0 384.128-208.064 436.8-288-52.608-79.872-211.456-288-436.8-288zm0 64a224 224 0 1 1 0 448 224 224 0 0 1 0-448zm0 64a160.192 160.192 0 0 0-160 160c0 88.192 71.744 160 160 160s160-71.808 160-160-71.744-160-160-160z"/></svg>
     <h3>{Math.floor(story.views / 2) }</h3>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => handleCopy(setCopy, storyId)}>
        <path fill="currentColor" fillRule="evenodd" d="M15.218 4.931a.4.4 0 0 1-.118.132l.012.006a.45.45 0 0 1-.292.074.5.5 0 0 1-.3-.13l-2.02-2.02v7.07c0 .28-.23.5-.5.5s-.5-.22-.5-.5v-7.04l-2 2a.45.45 0 0 1-.57.04h-.02a.4.4 0 0 1-.16-.3.4.4 0 0 1 .1-.32l2.8-2.8a.5.5 0 0 1 .7 0l2.8 2.79a.42.42 0 0 1 .068.498m-.106.138.008.004v-.01zM16 7.063h1.5a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-11c-1.1 0-2-.9-2-2v-10a2 2 0 0 1 2-2H8a.5.5 0 0 1 .35.15.5.5 0 0 1 .15.35.5.5 0 0 1-.15.35.5.5 0 0 1-.35.15H6.4c-.5 0-.9.4-.9.9v10.2a.9.9 0 0 0 .9.9h11.2c.5 0 .9-.4.9-.9v-10.2c0-.5-.4-.9-.9-.9H16a.5.5 0 0 1 0-1" clipRule="evenodd"></path></svg>
    </div>
    {copy && <div className='message'>Link Copied!</div>}
  </div>
  )
};

const Display = ({ story }) => {
  const  tagsData =story.tags.map(item => item).join(", ");
  return <div className="displaystory">
    <AuthorData data={story} />
    <h1 className="storyTitle">{story.title}</h1>
    <DisplayData storyId = {story.id} story = {story} />
    <CoverImage coverImage={story.cover_image_name} imageClass='displayStoryImage'/>
    {Array.isArray(story.content) && story.content.length > 0 && <Content content={story.content} />}
    <h2 className="tags">{`Tags: ${tagsData}`}</h2>
  </div>
};

const DisplayStory = () => {
  const { storyId } = useParams();
  const [story, setStory] = useState();
  useEffect(() => {
    const fetchStory = async () => {
      const storydata = await fetch(`http://localhost:8000/story/${storyId}`, {
        method: 'Get',
        credentials: 'include'
      })
      const storyResponse = await (await storydata).json();
      setStory(storyResponse.story);
    }
    fetchStory();
    return () => {
      document.title = 'Medium';
    }
  }, []);
  if (story) {
    document.title = story.title;
    return (
      <>
        <Display story={story} />
      </>
    );
  }
};

export default DisplayStory;
