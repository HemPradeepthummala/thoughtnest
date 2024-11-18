import { useEffect, useState } from 'react';
import CategoriseByAuthor from './CategoriseByAuthor';
import CategorisedByContent from './CategorisedByContent';
import CategorisedByTags from './CategorisedByTags';
// import CategorisedByDefault from './CategorisedByDefault';

const CategorisedBy = ({ matchedStories, categoriseBy }) => {
  const [change, setChange] = useState();
  useEffect(() => {
    switch (categoriseBy) {
      case 'categoriseByAuthor': setChange(<CategoriseByAuthor authorBased={matchedStories.authorBased} />); break;
      case 'categoriseByTags': setChange(<CategorisedByTags tagBased={matchedStories.tagBased} />); break;
      case 'categoriseByContent': setChange(<CategorisedByContent contentBased={matchedStories.contentBased} />); break;
      // default: setChange(<CategorisedByDefault matchedStories={matchedStories} />);
      default :' ';
    }
  }, [categoriseBy]);
  // console.log(change);
  return (
    <>
      {change}
    </>
  )
}

export default CategorisedBy;
