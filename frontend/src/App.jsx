import './App.css';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Stories from './components/DraftAPost/stories'
import Home from './components/Home/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { createContext, useState } from "react";
import useIsLogin from './customHooks/isLoggedIn';
import NavBar from './components/Home/NavBar';
import DisplayStory from './components/Home/DisplayStory';
import WelcomePage from './components/WelcomePage/WelcomePage';
import Profile from './profile/profile';
import Publish from './components/Publishing/publish';
import ProfileImage from './customHooks/useProfile';
// import Follower from './profile/followers';
// import Following from './profile/following';
import PublishedStories from './components/DraftAPost/stories/Published';
import DraftStories from './components/DraftAPost/stories/Drafts';
export const Data = createContext();

function App() {
  const [responseImage, setResponse] = useState();
  const isLoggedIn = useIsLogin();

  return (
    <Data.Provider value={{ responseImage, setResponse }}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={isLoggedIn ? <Home /> : <WelcomePage />} />
          <Route path='/write' element={<NewStoryPage />} />
          <Route path='displayStory/:storyId/:formStatus' element={<><NavBar /><DisplayStory /></>} />
          <Route path='/stories/' element={<><NavBar /><Stories /></>} >
            <Route path='drafts' element={<DraftStories/>}></Route>
            <Route path='published' element={<PublishedStories/>}></Route>
          </Route>
          <Route path='/profile/' element={<><NavBar /><Profile /></>}>
            {/* <Route path='following' element={<Following />}></Route> */}
            {/* <Route path='followers' element={<Follower />}></Route> */}
          </Route>
          <Route path='/Publish' element={<><NavBar /><Publish /></>} />
        </Routes>
      </BrowserRouter>
      <ProfileImage />
    </Data.Provider >
  )
}

export default App;

