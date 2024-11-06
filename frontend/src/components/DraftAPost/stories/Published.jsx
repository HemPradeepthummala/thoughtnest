import { useOutletContext } from "react-router-dom"
import DisplayStories, { DisplayEmpty }  from "./DisplayStoriesDrafts";

const PublishedStories = () => {
  const { storiesData } = useOutletContext();
  return (<>
    {(storiesData.published)? <DisplayStories stories={storiesData.published} message='published on: '/>:<DisplayEmpty message='No Stories Published' />}
  </>);
}
export default PublishedStories