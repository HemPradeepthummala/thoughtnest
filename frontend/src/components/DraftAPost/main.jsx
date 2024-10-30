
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
      <h1 className="Title" contentEditable='true' rows='1' onKeyDown={handleTitleKeyDown}>title</h1>
      <h3 className="content" contentEditable='true' rows='auto' ref={contentRef}>Tell your Story...</h3>
    </div>
  );
};

export default Main;