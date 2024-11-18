import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PublishStory } from "./NewStoryPage";

const Publish = () => {
  const [tagsArray, setTags] = useState([]);
  const [image, setImage] = useState();
  const { setClick } = useContext(PublishStory)
  const [showTagLimitMessage, setShowTagLimitMessage] = useState(false);
  const navigate = useNavigate();

  const handleTagChange = (e) => {
    const tags = e.target.value.split(',').map(tag => tag.trim());

    if (tags.length > 5) {
      setShowTagLimitMessage(true);
    } else {
      setShowTagLimitMessage(false);
    }
    setTags(tags);
  };


  const handlePublish = async () => {
    try {
      const form = new FormData();
      form.append("tags", tagsArray);
      if(image) {
        form.append('coverImage', image, image.name);
      }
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
          <button onClick={() => { setClick(false) }} className='wrongButton cancelBtn'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" d="m5 5 7 7m7 7-7-7m0 0 7-7m-7 7-7 7"></path></svg>
          </button>
          {showTagLimitMessage && (
            <h5 id="message" >
              You can only add up to 5 tags.
            </h5>
          )}
          <h3 style={{ padding: '12px' }}>Add Tags to Your Story</h3>
          <textarea
            placeholder="Add tags (separate tags with commas)"
            onChange={handleTagChange}
            rows="4"
            cols="40"
          />
          <div className='coverImage'>
            <label htmlFor="image" className='coverImageLabel'>CoverImage</label>
            <input type="file" name="image" id="image" className='coverImageInput' onInput={(e) => setImage(e.target.files[0])} />
          </div>
          <div className="modalActions">
            <button onClick={handlePublish} disabled={tagsArray.length > 5} >Publish</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Publish;
