import CategoriseByAuthor from "./CategoriseByAuthor";
import CategorisedByContent from "./CategorisedByContent";
import CategorisedByTags from "./CategorisedByTags";
const CategorisedByDefault = ({ matchedStories }) => {
  console.log(matchedStories);
  return (
    <div className='categorisedByDefault'>
      <CategorisedByTags tagBased={matchedStories.tagBased} />
      <CategoriseByAuthor authorBased={matchedStories.authorBased} />
      <CategorisedByContent contentBased={matchedStories.contentBased} />
    </div>
  )
}


export default CategorisedByDefault;