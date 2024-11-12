const DeletePopUp = ({ storyId, setDeleteButton }) => {
  const draft = {
    draftId: storyId
  }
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
    console.log(response);
  }
  return (
    <>
      <div className="responseBackground" onClick={() => setDeleteButton(false)}></div>
      <div className="deletePopUp">
        <button className="close" onClick={() => setDeleteButton(false)}>X</button>
        <h2>Delete Story</h2>
        <p>Deletion is not reversible, and the story will be completely deleted.</p>
        <div className="deletePopUpButtons">
          <button onClick={() => setDeleteButton(false)}>Cancel</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>

    </>
  )
};

export default DeletePopUp;