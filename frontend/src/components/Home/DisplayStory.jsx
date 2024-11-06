import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const DisplayStory = () => {
  const getDate = (date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const givenDate = new Date(date);
    const month = givenDate.getMonth();
    return (`${months[month]} ${givenDate.getDate()}, ${givenDate.getFullYear()}`)
  }
  const location = useLocation();
  const story = location.state;
  console.log(story)

  useEffect(() => {
    document.title = story.title;
    return () => {
      document.title = 'Medium';
    }
  }, []);


  return (
    <div className="displaystory">
      <h1 className="storyTitle">{story.title}</h1>
      <h3 className="Date">{getDate(story.published_at)}</h3>
      <h3 className="author">{story.author}</h3>
      {Array.isArray(story.content) && story.content.length > 0 && <p className="storyContent">{story.content[0].data.text}</p>}
    </div>
  )
}
export default DisplayStory;