import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Publish = () => {
  const [tagsArray, setTags] = useState([]);
  const navigate = useNavigate();

  const handleTagChange = (e) => {
    setTags(e.target.value.split(',').map(tag => tag.trim()));
  };

  const handlePublish = async () => {
    try {
      const response = await fetch('http://localhost:8000/user/stories', {
        method: 'GET',
        credentials: 'include',
      });
      const data = await response.json();

      const responseData = await fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        headers: {
          'accept':'application/json',
          'content-type': 'multipart/form-data'
        },
        credentials: 'include',
        body: JSON.stringify({ tags: tagsArray }),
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
