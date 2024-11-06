import { useOutletContext } from "react-router-dom"
import { DisplayDrafts, DisplayEmpty }  from "./DisplayStoriesDrafts";
const DraftStories = () => {
  const { storiesData } = useOutletContext();
  return (<>
   { (storiesData.drafts)? <DisplayDrafts stories={storiesData.drafts} message='Last modified on: '/>:<DisplayEmpty message='No Drafts Available' />}
  </>);
}
export default DraftStories;