import './NewStoryPage.css';
import Header from './Header'
import Editor from './Editor'
import { useState, createContext } from 'react';

export const PublishStory = createContext();

const NewStoryPage = () => {
  const [isSaved, setIsSaved] = useState('');
  const [storyData, setStoryData] = useState();

  return (
    <>
      <PublishStory.Provider value={{ storyData, setStoryData, isSaved, setIsSaved }} >
        <Header />
        <Editor />
      </PublishStory.Provider>
    </>
  );
};

export default NewStoryPage;