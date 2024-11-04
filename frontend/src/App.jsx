import './App.css';
import Authentication from './components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Home from './components/Home/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { createContext, useState } from "react";
import useIsLogin from './customHooks/isLoggedIn';
import NavBar from './components/Home/NavBar';
import DisplayStory from './components/Home/DisplayStory';
export const Data = createContext();


function App() {
  const [responseImage, setResponse] = useState();
  const isLoggedIn = useIsLogin();

  return (
    <Data.Provider value={{ responseImage, setResponse }}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={isLoggedIn ? <Home /> : <Authentication />} />
          <Route path='/write' element={<NewStoryPage />} />
          <Route path='displayStory' element={<><NavBar /><DisplayStory /></>} />
        </Routes>
      </BrowserRouter>
    </Data.Provider >
  )
}

export default App;

