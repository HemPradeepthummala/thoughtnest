import { useOutletContext } from "react-router-dom"
import { DisplayDrafts, DisplayEmpty } from "./DisplayStoriesDrafts";
const DisplayDraftStories = () => {
  const { storiesData } = useOutletContext();
  console.log(storiesData);
  return (<>
    {(Array.isArray(storiesData.drafts) && (storiesData.drafts.length)) ? <DisplayDrafts stories={storiesData.drafts} message='Last modified on: ' /> : <DisplayEmpty message='No Drafts Available' />}
  </>);
}
export default DisplayDraftStories;