import { useOutletContext } from "react-router-dom"
import DisplayStories, { DisplayEmpty }  from "./DisplayStoriesDrafts";
const DraftStories = () => {
  const { storiesData } = useOutletContext();
  return (<>
   { (storiesData.drafts)? <DisplayStories stories={storiesData.drafts} message='Last modified on: '/>:<DisplayEmpty message='No Drafts Available' />}
  </>);
}
export default DraftStories;