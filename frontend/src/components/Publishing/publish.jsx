import { useContext } from "react";
import { PublishStory } from "../DraftAPost/NewStoryPage";
const Publish =({setClick})=>{
  const {storyData } = useContext(PublishStory);
  console.log(storyData)
  return(
  <>{setClick(false)}
  </>
  );
}

export default Publish;