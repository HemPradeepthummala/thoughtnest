import './NewStoryPage.css';
import Header from './Header'
import Editor from './Editor'
import { useState, createContext } from 'react';

export const PublishStory = createContext();

const NewStoryPage = () => {
  const [isSaved, setIsSaved] = useState('');
  const [storyData, setStoryData] = useState();
  const [draft,saveDraft] = useState();
  const [state,setState] = useState();
  const [click, setClick] = useState(false);

  return (
    <>
      <PublishStory.Provider value={{ storyData, setStoryData, isSaved, setIsSaved, draft,saveDraft, click, setClick,setState,state}} >
        <Header />
        <Editor />
      </PublishStory.Provider>
    </>
  );
};

export default NewStoryPage;