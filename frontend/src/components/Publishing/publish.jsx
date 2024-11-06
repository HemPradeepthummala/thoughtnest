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
        const responseData = await fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(tags)
      });
      console.log(responseData);
      const story =  await fetch(`http://localhost:8000/story/${data.drafts[0].id}`,{
        method:'Get',
        credentials:'include'
      })
      const storyResponse = await (await story).json();
      setStoryData(storyResponse.story);
    }
    fetchApi();
  }, [])
  if (storyData)
  {
    navigate('/displayStory', {state:storyData});
  }
  return (
    <>

    </>
  );
}

export default Publish;