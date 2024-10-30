// import React from 'react';

const Draftstories = () => {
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
      <hr/>
    </div>
  );
};

export default Draftstories;
