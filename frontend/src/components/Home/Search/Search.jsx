import { useState } from "react";
import useGetStories from "../../../customHooks/allStories";
import DashBoardStory from "../DashBoardStory";

import "./SearchPageStyles.css";

const Search = () => {
  const [isEnterTyped, setOnEnter] = useState(0);
  const [searchBoxInputValue, setInputValue] = useState('');
  const allStories = useGetStories();

  const handleOnEnter = (event) => {
    if (event.key === 'Enter') {
      setOnEnter(isEnterTyped + 1);
      setInputValue(event.target.value);
    }
  }

  const searchFunctionality = (story, inputValue) => {
    if (story.title.toLowerCase().includes(inputValue.toLowerCase())) {
      return true;
    }
    return story.content.some(aContentType => {
      console.log(Object.keys(aContentType.data).length > 0 && aContentType.data.text.includes(inputValue));
      return Object.keys(aContentType.data).length > 0 && aContentType.data.text.includes(inputValue);
    })
  };

  return (
    <div className='searchContainer'>
      <h2>Explore Stories Here</h2>
      <div className="searchBox">
        <label htmlFor="searchBoxInputId">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M4.092 11.06a6.95 6.95 0 1 1 13.9 0 6.95 6.95 0 0 1-13.9 0m6.95-8.05a8.05 8.05 0 1 0 5.13 14.26l3.75 3.75a.56.56 0 1 0 .79-.79l-3.73-3.73A8.05 8.05 0 0 0 11.042 3z" clipRule="evenodd"></path></svg>
        </label>
        <input type="search" id="searchBoxInputId" className="searchBoxInput" onKeyDown={handleOnEnter} placeholder="search here" />
      </div>
      <div className="results">
        {
          isEnterTyped ?
            allStories.stories.map(story => {
              return searchFunctionality(story, searchBoxInputValue) && <DashBoardStory story={story} key={story.id} />;
            }) : <></>
        }
      </div>
    </div>
  )
}

export default Search;
