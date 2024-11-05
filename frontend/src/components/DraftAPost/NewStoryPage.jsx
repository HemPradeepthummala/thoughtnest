import './NewStoryPage.css';
import Header from './Header'
import Editor from './Editor'
import { useState } from 'react';
const NewStoryPage = () => {
  const [isSaved, setIsSaved] = useState('');

  return (
    <>
      <Header isSaved={isSaved}/>
      <Editor setIsSaved={setIsSaved} title='' content=''/>
    </>
  );
};

export default NewStoryPage;