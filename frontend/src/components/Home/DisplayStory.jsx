import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthorData } from "./DashBoardStory";
import DOMPurify from 'dompurify';


const Content = ({ content }) => {
   return content.map(contentData => <p key={content.index} className="storyContent">{contentData.data.text}</p>)
}

const Display = ({ story }) => {
  console.log(DOMPurify.sanitize(story.content[0].data.text));

  return <div className="displaystory">
    <AuthorData data={story} />
    <h1 className="storyTitle">{story.title}</h1>
    {Array.isArray(story.content) && story.content.length > 0 && <Content content={story.content} />}
  </div>
}

const DisplayForm = ({ storyId, handleclose }) => {

  const handleCopy = () => {
    const url = `${window.location.origin}/displayStory/${storyId}/false`;
    navigator.clipboard.writeText(url)
      .then(() => handleclose(false))
  }

  return (
    <>
      <div className="locationCopyBackground"></div>
      <div className="locationCopy">
        <button className="closeButton" onClick={() => { handleclose(false) }}><svg width="29" height="29" ><path fillRule="evenodd" d="m20.13 8.11-5.61 5.61-5.609-5.61-.801.801 5.61 5.61-5.61 5.61.801.8 5.61-5.609 5.61 5.61.8-.801-5.609-5.61 5.61-5.61"></path></svg></button>
        <h2 className="locationCopyHeading">Your Story is Published!</h2>
        <button onClick={handleCopy} className="copyLinkButton">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="m12.505 9.678.59-.59a5 5 0 0 1 1.027 7.862l-2.829 2.83a5 5 0 0 1-7.07-7.072l2.382-2.383q.002.646.117 1.298l-1.793 1.792a4 4 0 0 0 5.657 5.657l2.828-2.828a4 4 0 0 0-1.046-6.411q.063-.081.137-.155m-1.01 4.646-.589.59a5 5 0 0 1-1.027-7.862l2.828-2.83a5 5 0 0 1 7.071 7.072l-2.382 2.383a7.7 7.7 0 0 0-.117-1.297l1.792-1.793a4 4 0 1 0-5.657-5.657l-2.828 2.828a4 4 0 0 0 1.047 6.411 2 2 0 0 1-.138.155" clipRule="evenodd"></path></svg>
          Copy Link
        </button>
      </div>
    </>
  )
}

const DisplayStory = () => {
  const { storyId, formStatus } = useParams();
  const [story, setStory] = useState();
  let status = formStatus;
  if (formStatus === 'false') status = false
  const [close, handleclose] = useState(Boolean(status));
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
    return (<>
      {(close) && <DisplayForm storyId={storyId} handleclose={handleclose} />}
      <Display story={story} />
    </>
    );
  }
}
export default DisplayStory;