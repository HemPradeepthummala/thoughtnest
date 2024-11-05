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
          <Route path='displayStory' element={<><NavBar /><DisplayStory /></>} />
          <Route path='/stories' element={<><NavBar /><Stories /></>} />
          <Route path='/profile' element={<><NavBar /><Profile /></>} />
        </Routes>
      </BrowserRouter>
    </Data.Provider >
  )
}

export default App;

