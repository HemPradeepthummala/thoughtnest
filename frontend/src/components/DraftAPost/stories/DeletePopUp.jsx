import { useState } from "react";
import { useNavigate } from "react-router-dom";

const DeletePopUp = ({ storyId, setDeleteButton }) => {
  const [deleteMessage, setDeleteMessage] = useState();
  const navigate = useNavigate();
  const draft = {
    draftId: storyId
  };
  const handleDelete = async () => {
    const response = await fetch('http://localhost:8000/draft', {
      method: 'DELETE',
      credentials: 'include',
      headers: {
        'accept': 'application/json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(draft)
    });
    if (response.ok) {
      setDeleteMessage(true);
      setTimeout(() =>
        navigate(0)
        , 1000)
    }
    console.log(response);
  };

  return (
    <>
      {deleteMessage && <div className="message">Deleting Draft!</div>}
      <div className="responseBackground" onClick={() => setDeleteButton(false)}></div>
      <div className="deletePopUp">
        <button className="wrongButton cross" onClick={() => setDeleteButton(false)}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" d="m5 5 7 7m7 7-7-7m0 0 7-7m-7 7-7 7"></path></svg>
        </button>
        <h2>Delete Story</h2>
        <p>Deletion is not reversible, and the story will be completely deleted.</p>
        <div className="deletePopUpButtons">
          <button onClick={() => setDeleteButton(false)} className="cancelButton">Cancel</button>
          <button onClick={handleDelete} className="deleteButton">Delete</button>
        </div>
      </div>

    </>
  )
};

export default DeletePopUp;