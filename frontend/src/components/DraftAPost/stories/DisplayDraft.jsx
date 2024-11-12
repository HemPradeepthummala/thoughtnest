import { useState } from "react";
import DOMParserReact from "dom-parser-react";
import { getDate } from "../../Home/DashBoardStory"
import { Link } from "react-router-dom";

const DisplayDraft = ({ story, message }) => {
  const [displayPopUp, setDisplayPopUp] = useState(false);
  return (
    <div className="story" >
      <h3 className="storyTitle">{story.title || 'No Title'}</h3>
      {(story.content.length > 0) && <p className="intro"><DOMParserReact source={story.content[0].data.text} /></p>}
      <div className="editorOptions">
        <p className="Date">{message}{getDate(story.published_at || story.last_modified)}</p>
        <div onClick={() => setDisplayPopUp(!displayPopUp)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 21 21" className="cg"><path fillRule="evenodd" d="m4 7.331 6.032 6.67.495.547.495-.547 5.973-6.603-.989-.895-5.974 6.603h.99l-6.033-6.67z"></path></svg>
          {
            displayPopUp &&
            <div className="draftsPopUp">
              <Link to={'/write'} state={story} >
                <p>Edit Draft</p>
              </Link>
              <p className="deleteButton">Delete Draft</p>
            </div>
          }
        </div>
      </div>
    </div>
  )
};

export default DisplayDraft;