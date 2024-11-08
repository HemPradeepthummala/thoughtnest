import { Link, useNavigate } from "react-router-dom"
import { getDate } from "../../Home/DashBoardStory"
import DOMParserReact from "dom-parser-react";

  export const DisplayEmpty = ({message}) => {
    return (<p className="noDrafts">{message}</p>)
  }

  export const DisplayDrafts = ({stories,message}) => {

    return (
      stories.map(story => {
        return (
          <Link to={'/write'} state={story} key={story.id}>
          <div className="story">
            <h3 className="storyTitle">{story.title || 'No Title'}</h3>
            {(story.content.length > 0) && <p className="intro"><DOMParserReact source={story.content[0].data.text} /></p>}
            <p className="Date">{message}{getDate(story.published_at || story.last_modified)}</p>
          </div>
        </Link>
      )
    })
  )
};

export const DisplayPublishedStories = ({stories,message}) => {
  const navigate = useNavigate();

  return (
    stories.map(story => {
      return (
        <div className="story" key={story.id} onClick={() => navigate(`/displayStory/${story.id}`)}>
          <h3 className="storyTitle">{story.title || 'No Title'}</h3>
          {(story.content.length > 0) && <p className="intro"><DOMParserReact source={story.content[0].data.text} /></p>}
          <p className="Date">{message}{getDate(story.published_at || story.last_modified)}</p>
        </div>
      )
    })
  )
}
