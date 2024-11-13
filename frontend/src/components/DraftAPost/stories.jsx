import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NewStoryPage.css';
import { Outlet } from 'react-router-dom';
import DisplayDraftStories from './stories/Drafts';
import PublishedStories from './stories/Published';

const Header = () => {
  return (
    <header className="DraftStoryheader">
      <h1 className='yourStories'>Your stories</h1>
      <div className="buttons">
        {/* <Link to = {'/write'} className="write-button">Write a story</Link> */}
        {/* <Link to={''} className="import-button">Import a story</Link> */}
      </div>
    </header>
  );
};

const Draftstories = () => {
  const [storiesData, setStoriesData] = useState([]);
  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const response = await fetch('http://localhost:8000/user/stories/', { method: "GET", credentials: "include", });
        if (response.ok) {
          const data = await response.json();
          setStoriesData(data);
        } else {
          console.error('Failed to fetch drafts');
        }
      } catch (error) {
        console.error('Error fetching drafts:', error);
      }
    };
    fetchDrafts();
  }, []);
  // console.log(storiesData);
  // const navigate = useNavigate();
  // useEffect(() => {
  //   setTimeout(() => {
  //     navigate('drafts');
  //   }, 1000);
  // },[])
  const [publishedClass, setPublishedClass] = useState('inActive')
  const [draftsClass, setDraftsClass] = useState('active')
  const handleState = () => {
    setPublishedClass(publishedClass === 'active' ? 'inActive' : 'active')
    setDraftsClass(draftsClass === 'active' ? 'inActive' : 'active')
  }
  return (
    <div className="stories">
      <Header />
      <nav className="DraftStorynav">
        <Link to='drafts' id='draftsHeading' element={<DisplayDraftStories />} >
          <div className={draftsClass} onClick={handleState}>
            Drafts
          </div>
        </Link>
        <Link to='published' element={<PublishedStories />} >
          <div className={publishedClass} onClick={handleState}>
            Published
          </div>
        </Link>
      </nav>
      <hr />
      <Outlet context={{ storiesData }} className='stories'><DisplayDraftStories /></Outlet>
    </div>
  );
};

export default Draftstories;
