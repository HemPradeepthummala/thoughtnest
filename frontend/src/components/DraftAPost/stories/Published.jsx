import { useOutletContext } from "react-router-dom"
import { DisplayEmpty, DisplayPublishedStories }  from "./DisplayStoriesDrafts";

const PublishedStories = () => {
  const { storiesData } = useOutletContext();
  return (<>
    {(Array.isArray(storiesData.published) && storiesData.published.length)? <DisplayPublishedStories stories={storiesData.published} message='published on: '/>:<DisplayEmpty message='No Stories Published' />}
  </>);
}
export default PublishedStories;