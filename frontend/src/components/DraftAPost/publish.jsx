import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
const Publish = () => {
  const [storyData, setStoryData] = useState();
  const navigate = useNavigate();
  const tags= []
  useEffect(() => {
    const fetchApi = async () => {
      const response = fetch('http://localhost:8000/user/stories',
        {method:'GET',
          credentials:'include'
        });
        const data =  (await (await response).json());
        const responseData = await fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        headers: {
          'accept':'application/json',
          'content-type': 'multipart/form-data'
        },
        credentials: 'include',
        body: JSON.stringify(tags)
      });
      console.log(responseData);
      setStoryData(data.drafts[0]);
    }
    fetchApi();
  }, [])
  if (storyData)
  {
    navigate(`/displayStory/${storyData.id}`,{state: {text:true}});
  }
  return (
    <>
    </>
  );
}

export default Publish;