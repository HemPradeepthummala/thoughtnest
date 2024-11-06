import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NewStoryPage.css';

const Draftstories = () => {
  const [drafts, setDrafts] = useState([]);
  const [published, setPublished] = useState([])
  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const response = await fetch('http://localhost:8000/user/stories/', { method: "GET", credentials: "include", });
        if (response.ok) {
          const data = await response.json();
          setDrafts(data.drafts);
          setPublished(data.published);
          console.log(data);
        } else {
          console.error('Failed to fetch drafts');
        }
      } catch (error) {
        console.error('Error fetching drafts:', error);
      }
    };
    fetchDrafts();
  }, []);

  const getDate = (date) => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const givenDate = new Date(date);
    const month = givenDate.getMonth();
    return (`${months[month + 1]} ${givenDate.getDate()} ${givenDate.getFullYear()}`)
  }

  return (
    <div className="stories">
      <header className="DraftStoryheader">
        <h1 className='storiesHeading'>Your stories</h1>
        <div className="buttons">
          {/* <Link to = {'/write'} className="write-button">Write a story</Link> */}
          <Link to={''} className="import-button">Import a story</Link>
        </div>
      </header>
      <nav className="DraftStorynav">
        <span>Drafts</span>
        <span>Published</span>
      </nav>
      <hr />
      <div className="draft-list">
        {drafts.length > 0 ? (drafts.map((draft) => (
          <div
            key={draft.id}
            className="draft-item">
            <Link to={'/write'} state={draft}>
              <h2>{draft.title === '' ? 'untitled' : draft.title}</h2>
              <p className='Date'>{getDate(draft.last_modified)}</p>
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
      </div>
    </div>
  );
};

export default Draftstories;
