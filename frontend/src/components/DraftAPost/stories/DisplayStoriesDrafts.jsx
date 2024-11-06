import { getDate } from "../../Home/DashBoardStory"
export const DisplayEmpty = ({message}) => {
return (<h1>{message}</h1>)
}
const DisplayStories = ({stories, message}) => {
  return (
    stories.map(story=>{
      return(<div className="story" key={story.id}>
        <h3 className="storyTitle">{story.title||'No Title'}</h3>
        {(story.content.length>0)&&<p className="intro">{story.content[0].data.text}</p>}
        <p className="Date">{message}{getDate(story.published_at||story.last_modified)}</p>
      </div>)
    })
  )
}
export default DisplayStories;