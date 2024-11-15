import CategoriseByAuthor from '../CategoriseByAuthor';
import CategorisedByContent from './CategorisedByContent';
import CategorisedByTags from './CategorisedByTags';

const CategorisedBy = ({ matchedStories }) => {
  console.log(matchedStories);
  return (
    <>
      <CategoriseByAuthor authorBased={matchedStories.authorBased} />
      <CategorisedByTags tagBased={matchedStories.tagBased} />
      <CategorisedByContent contentBased={matchedStories.contentBased} />
    </>
  )
}

export default CategorisedBy;
