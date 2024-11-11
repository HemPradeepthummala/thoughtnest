import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthorData } from "./DashBoardStory";
import DOMParserReact from 'dom-parser-react';
import ClapCount from "./clapFeature/clapCount";
import ResponseCount from "./Responses/ResponseCount";

const Content = ({ content }) => {
  // console.log(content)
  return content.map(contentData =>
    <div className="storyData" key={content.id}>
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
}

const handleCopy = (setCopy, storyId) => {
  const url = `${window.location.origin}/displayStory/${storyId}`;
  navigator.clipboard.writeText(url)
    .then(() => setCopy(true))
    .then(() => setTimeout(() => {
      setCopy(false);
    }, 1000))
}

const Display = ({ story }) => {
  const [copy, setCopy] = useState(false);
  const [click, setClick] = useState(false);
  return <div className="displaystory">
    <AuthorData data={story} />
    <h1 className="storyTitle">{story.title}</h1>
    {copy && <div className='message'>Link Copied!</div>}
    <div >
      <div className="positionOfStory" >
        <ClapCount story={story} />
        <ResponseCount storyId={story.id} clicked={click} setClick={setClick} />
        <svg className="svgCopyLink" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24" onClick={() => handleCopy(setCopy, story.id)}>
          <path fill="currentColor" fillRule="evenodd" d="m12.505 9.678.59-.59a5 5 0 0 1 1.027 7.862l-2.829 2.83a5 5 0 0 1-7.07-7.072l2.382-2.383q.002.646.117 1.298l-1.793 1.792a4 4 0 0 0 5.657 5.657l2.828-2.828a4 4 0 0 0-1.046-6.411q.063-.081.137-.155m-1.01 4.646-.589.59a5 5 0 0 1-1.027-7.862l2.828-2.83a5 5 0 0 1 7.071 7.072l-2.382 2.383a7.7 7.7 0 0 0-.117-1.297l1.792-1.793a4 4 0 1 0-5.657-5.657l-2.828 2.828a4 4 0 0 0 1.047 6.411 2 2 0 0 1-.138.155" clipRule="evenodd">
          </path>
        </svg>
      </div>
      {copy && <div className='message'>Link Copied!</div>}
    </div>
    {Array.isArray(story.content) && story.content.length > 0 && <Content content={story.content} />}
    {/* <div className="positionOfStory">
      <ClapCount story={story} />
      <ResponseCount storyId={story.id} clicked={click} setClick={setClick} />
    </div> */}
  </div>
}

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
}
export default DisplayStory;