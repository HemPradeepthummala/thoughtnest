import { useContext, useEffect,useState } from "react";
import { PublishStory } from "../DraftAPost/NewStoryPage";
const Publish = () => {
  const { storyData } = useContext(PublishStory);
  const [data, setData] = useState([]);
  useEffect(() => {
    const fetchApi = async () => {
      console.log('call')
      const response = await fetch('http://localhost:8000/user/stories',
        {
          method: 'GET',
          credentials: 'include'
        });
      const responseData = await (await response.json()).published;
      await setData(responseData);
console.log(data);
console.log('called')
    }
    const putData = async () => {
    console.log('called put');
       setData(()=>{[...data,storyData]
       console.log(data)});
      console.log(data)
    //   const response = await fetch('http://localhost:8000/user/stories',
    //     {
    //       method: 'PUT',
    //       credentials: 'include',
    //       header: {
    //         'content-type': 'apllication/json'
    //       }
    //     }
    //   )
    }
    const callfunctions = async() => {
      await fetchApi();
      await putData();
    } 
    callfunctions();
  }, [])
  return (
    <>
    </>
  );
}

export default Publish;