import { useState } from "react";
import DOMParserReact from "dom-parser-react";
import { getDate } from "../../Home/DashBoardStory";
import { Link } from "react-router-dom";
import DeletePopUp from "./DeletePopUp";

const DisplayDraft = ({ story, message }) => {
  const [deleteButton, setDeleteButton] = useState(false);

  return (
    <div className="story" >
      <Link to={'/write'} state={story} >
        <h3 className="storyTitle">{story.title || 'No Title'}</h3>
        {(story.content.length > 0) && <p className="intro"><DOMParserReact source={story.content[0].data.text} /></p>}
      </Link >
      <div className="editorOptions">
        <p className="Date">{message}{getDate(story.published_at || story.last_modified)}</p>
        <img
          src="../../src/assects/images/deleteSvg.svg"
          onClick={() => setDeleteButton(true)}
          style={{ width: '30px', height: '40px' }} />
      </div>
      {deleteButton && <DeletePopUp storyId={story.id} setDeleteButton={setDeleteButton} />}
    </div>

  )
};

export default DisplayDraft;