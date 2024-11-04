import { useState, useEffect } from 'react';
const Draftstories = () => {
  const [drafts, setDrafts] = useState([]);
  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const response = await fetch('http://localhost:8000/user/stories/',{method: "GET", credentials: "include",});
        if (response.ok) {
          const data = await response.json();
          setDrafts(data.drafts);
          console.log(data)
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
      <header className="DraftStoryheader">
        <h1>Draft stories</h1>
        <div className="buttons">
          <button className="write-button">Write a story</button>
          <button className="import-button">Import a story</button>
        </div>
      </header>
      <nav className="DraftStorynav">
        <span>Drafts</span>
        <span>Published</span>
        <span>Responses</span>
      </nav>
      <hr />
      <div className="draft-list">
        {drafts.length > 0 ? (drafts.map((draft) => (
          <div key={draft.id} className="draft-item">
            <h2>{draft.title === '' ? 'untitled' : draft.title}</h2>
          </div>))
          ) : (<p>No drafts available</p>)}
      </div>
    </div>
  );
};

export default Draftstories;
