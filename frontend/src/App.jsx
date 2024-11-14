import './App.css';
import { BrowserRouter, Route, Routes, Outlet } from 'react-router-dom';
import { createContext, useState } from "react";
import useIsLogin from './customHooks/isLoggedIn';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Stories from './components/DraftAPost/stories';
import Home from './components/Home/Home';
import NavBar from './components/Home/NavBar';
import DisplayStory from './components/Home/DisplayStory';
import WelcomePage from './components/WelcomePage/WelcomePage';
import Profile from './components/profile/profile';
import ProfileImage from './customHooks/useProfile';
import DisplayDraftStories from './components/DraftAPost/stories/Drafts';
import PublishedStories from './components/DraftAPost/stories/Published';
import LogoutPopUp from './components/DraftAPost/LogoutpopUp';
import Follower from './components/profile/followers';
import Following from './components/profile/following';
import UserProfile from './components/Home/userProfile';
import Search from './components/Home/Search/Search';

export const Data = createContext();

const LayoutWithNavBar = () => (
  <>
    <NavBar />
    <Outlet />
  </>
);

function App() {
  const [responseImage, setResponse] = useState();
  const isLoggedIn = useIsLogin();

  return (
    <Data.Provider value={{ responseImage, setResponse }}>
      <BrowserRouter>
        <Routes>
          <Route path='/WelcomePage' element={<WelcomePage />} />
          <Route path="write" element={isLoggedIn ? <NewStoryPage /> : <WelcomePage />} />
          <Route path='/' element={isLoggedIn ? <LayoutWithNavBar /> : <WelcomePage />}>
            <Route index element={<Home />} />
            <Route path="userProfile/:storyId" element={<UserProfile />} />
            <Route path='search' element={<Search />} ></Route>
            <Route path="displayStory/:storyId" element={<DisplayStory />} />
            <Route path="stories" element={<Stories />}>
              <Route path="drafts" element={<DisplayDraftStories />} />
              <Route path="published" element={<PublishedStories />} />
            </Route>
            <Route path="profile/" element={<Profile />} >
              <Route path='followers' element={<Follower />} />
              <Route path='following' element={<Following />} />
            </Route>
          </Route>
          <Route path='logout' element={isLoggedIn ? <LogoutPopUp /> : <WelcomePage />} />
        </Routes>
      </BrowserRouter>
      <ProfileImage />
    </Data.Provider>
  );
}

export default App;
