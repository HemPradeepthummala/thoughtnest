import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
const Publish = () => {
  const [storyData, setStoryData] = useState();
  const navigate = useNavigate();
  const tags= ['farm']
  useEffect(() => {
    const fetchApi = async () => {
      const response = fetch('http://localhost:8000/user/stories',
        {method:'GET',
          credentials:'include'
        });
        const data =  (await (await response).json());
        setStoryData(data.drafts[0]);
        const responseData = await fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(tags)
      });
      console.log(responseData);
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