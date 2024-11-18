import { useEffect, useState } from "react";
import "./SearchPageStyles.css";
import CategorisedBy from "./Categorise/Categorised/CategorisedBy";
import SelectCategorise from "./Categorise/SelectCategorise";
import DashBoard from "../DashBoard";

const Search = () => {
  const [searchBoxInputValue, setInputValue] = useState('');
  const [matchedStories, setMatchedStories] = useState({ authorBased: [], tagBased: [], contentBased: [] });
  const [categoriseBy, setCategoriseBy]= useState();

  useEffect(() => {
    const fetchResults = async () => {
      const response = await fetch(`http://localhost:8000/search?keyword=${searchBoxInputValue}`, {
        method: 'GET',
        credentials: 'include'
      });
      const data = await response.json();
      console.log(data);    
      setMatchedStories(data);
    };
    fetchResults();
  }, [searchBoxInputValue]);

  const handleOnEnter = (event) => {
    if (event.key === 'Enter') {
      setInputValue(event.target.value);
    }
  };
  console.log(matchedStories);
  console.log(categoriseBy);
  return (
    <div className='searchContainer'>
      <h2>Explore The Stories Here</h2>
      <div className="searchBox">
        <label htmlFor="searchBoxInputId">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M4.092 11.06a6.95 6.95 0 1 1 13.9 0 6.95 6.95 0 0 1-13.9 0m6.95-8.05a8.05 8.05 0 1 0 5.13 14.26l3.75 3.75a.56.56 0 1 0 .79-.79l-3.73-3.73A8.05 8.05 0 0 0 11.042 3z" clipRule="evenodd"></path></svg>
        </label>
        <input type="search" id="searchBoxInputId" className="searchBoxInput" onKeyDown={handleOnEnter} placeholder="Search here" />
      </div>
      <div>
        <SelectCategorise setCategoriseBy={setCategoriseBy} />
      </div>
      <div className="results">
       {searchBoxInputValue.length> 0 ?( 
          matchedStories.authorBased.length > 0 || matchedStories.tagBased.length > 0 || matchedStories.contentBased.length > 0 ?
            <CategorisedBy categoriseBy={categoriseBy} matchedStories={matchedStories} /> :
            <><h2 className="noResultsFound">No Results Found</h2></>
        ):(<DashBoard/>)}
      </div>
    </div>
  )
};

export default Search;
