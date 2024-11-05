import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NewStoryPage.css';
const Draftstories = () => {
  const [drafts, setDrafts] = useState([]);
  const [draftId, setDraftId] = useState(null);
  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        const response = await fetch('http://localhost:8000/user/stories/',{method: "GET", credentials: "include",});
        if (response.ok) {
          const data = await response.json();
          setDrafts(data.drafts);
        } else {
          console.error('Failed to fetch drafts');
        }
      } catch (error) {
        console.error('Error fetching drafts:', error);
      }
    };
    fetchDrafts();
  }, []);

  useEffect(() => {
    const fetchDraft = async (draftId) => {
      const response = await fetch(`http://localhost:8000/draft/${draftId}`,{
        method: 'GET',
        credentials: 'include',
        headers:{
          'accept': 'application/json'
        }
      });
      if (response.ok) {
        const draft = await response.json();
        console.log(draft);
      } else {
        console.error('Failed to fetch drafts');
      }
    }
    fetchDraft(draftId);

  },[draftId])


  return (
    <div className="stories">
      <header className="DraftStoryheader">
        <h1>Your stories</h1>
        <div className="buttons">
          <Link to= {'/write'} className="write-button">Write a story</Link>
          <Link to= {''} className="import-button">Import a story</Link>
        </div>
      </header>
      <nav className="DraftStorynav">
        <span>Drafts</span>
      </nav>
      <hr />
      <div className="draft-list">
        {drafts.length > 0 ? (drafts.map((draft) => (
          <div 
            key={draft.id} 
            className="draft-item">
            <h2 
            onClick={() => setDraftId(draft.id)}
            >{draft.title === '' ? 'untitled' : draft.title}</h2>
          </div>))
          ) : (<p>No drafts available</p>)}
      </div>
    </div>
  );
};

export default Draftstories;
