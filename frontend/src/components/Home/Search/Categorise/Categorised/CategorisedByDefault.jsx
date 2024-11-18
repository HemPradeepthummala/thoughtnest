import CategoriseByAuthor from './CategoriseByAuthor';
import CategorisedByContent from './CategorisedByContent';
import CategorisedByTags from './CategorisedByTags';

const CategorisedByDefault = (matchedStories) => {

  return (
    <div>
      <CategoriseByAuthor authorBased={matchedStories.authorBased} />
      <CategorisedByTags tagBased={matchedStories.tagBased} />
      <CategorisedByContent contentBased={matchedStories.contentBased} />
    </div>
  )
}


export default CategorisedByDefault;