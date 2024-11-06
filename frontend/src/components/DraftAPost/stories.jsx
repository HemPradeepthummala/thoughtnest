import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NewStoryPage.css';
import { Outlet } from 'react-router-dom';
import DraftStories from './stories/Drafts';
import PublishedStories from './stories/Published';

const Header = () => {
  return (
    <header className="DraftStoryheader">
      <h1>Your stories</h1>
      <div className="buttons">
        {/* <Link to = {'/write'} className="write-button">Write a story</Link> */}
        <Link to={''} className="import-button">Import a story</Link>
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

  return (
    <div className="stories">
      <Header />
      <nav className="DraftStorynav">
        <Link to='drafts' element={<DraftStories/>} >Drafts</Link>
        <Link to='published' element={<PublishedStories/>} > Published</Link>
      </nav>
      <hr />
      <Outlet context={{storiesData}} className='stories' />
      {/* <div className="draft-list">
        {drafts.length > 0 ? (drafts.map((draft) => (
          <div
            key={draft.id}
            className="draft-item">
            <Link to={'/write'} state={draft}>
              <h2>{draft.title === '' ? 'untitled' : draft.title}</h2>
            </Link>
          </div>))
        ) : (<p>No drafts available</p>)}
      </div>
      <h2>stories</h2>
      <div className="draft-list">
        {published.length > 0 ? (published.map((published) => (
          <div key={published.id} className="draft-item">
            <h2>{published.title === '' ? 'untitled' : published.title}</h2>
          </div>))
        ) : (<p>No stories Published</p>)}
      </div> */}
    </div>
  );
};

export default Draftstories;
