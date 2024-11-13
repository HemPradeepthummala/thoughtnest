import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Publish = () => {
  const [tagsArray, setTags] = useState([]);
  const [message, setMessage] = useState(false);
  const navigate = useNavigate();

  const handleTagChange = (e) => {
    if (tagsArray.length <= 5) {
      setTags(e.target.value.split(',').map(tag => tag.trim()));
      setMessage(false)
    } else {
      setMessage(true)
    }
  };

  const handlePublish = async () => {
    try {
      const form = new FormData();
      form.append("tags", tagsArray);
      const response = await fetch('http://localhost:8000/user/stories', {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();

      const responseData = await fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        credentials: 'include',
        body: form,
      });
      if (responseData.ok) {
        navigate(`/displayStory/${data.drafts[0].id}`, { state: { text: true } });
      }
    } catch (error) {
      console.error("Error fetching or publishing story:", error);
    }
  };

  return (
    <>
      <div className="publishModal">
        <div className="modalContent">
        {message && <div style={{color :'black'}}>Enter maximum 5  tags</div>}
          <h2>Add Tags to Your Story</h2>
          <textarea
            placeholder="Add tags (separate tags with commas)"
            onChange={handleTagChange}
            rows="4"
            cols="50"
          />
          <div className="modalActions">
            <button onClick={handlePublish}>Publish</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Publish;
