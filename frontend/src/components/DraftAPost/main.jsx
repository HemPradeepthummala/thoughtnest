
import { useRef } from 'react';
const Main = () => {
  const contentRef = useRef(null);
  const handleTitleKeyDown = (event) => {
    if (event.key === 'Enter') {
      contentRef.current.focus();
    }
  }
  return (
    <div className="main">
      <input className="Title" onKeyDown={handleTitleKeyDown} placeholder='title'></input>
      <textarea className="content" ref={contentRef} placeholder='Tell your Story...'></textarea>
    </div>
  );
};

export default Main;