import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { AuthorData } from "./DashBoardStory";

const Display = ({ story }) => {
  return <div className="displaystory">
    <h1 className="storyTitle">{story.title}</h1>
    <AuthorData data={story} />
    {Array.isArray(story.content) && story.content.length > 0 && <p className="storyContent">{story.content[0].data.text}</p>}
  </div>
}

const DisplayForm = ({ storyId }) => {

  const handleCopy = () => {
    const url = `${window.location.origin}/displayStory/${storyId}/false`;
    navigator.clipboard.writeText(url)
      .then(() => console.log('success'))
  }

  return (
    <div className="LocationCopy">
      <button onClick={handleCopy}>Copy Link</button>
    </div>
  )
}

const DisplayStory = () => {
  const { storyId, formStatus } = useParams();
  const [story, setStory] = useState();
  useEffect(() => {
    console.log(storyId);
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
      {formStatus && <DisplayForm storyId={storyId} />}
      <Display story={story} />
    </>
    );
  }
}
export default DisplayStory;