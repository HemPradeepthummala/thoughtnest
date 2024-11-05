import { useContext } from "react";
import { PublishStory } from "../DraftAPost/NewStoryPage";
const Publish =()=>{
  const {storyData } = useContext(PublishStory);
  console.log(storyData)
  return(
  <>
  </>
  );
}

export default Publish;