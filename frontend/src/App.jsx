import './App.css';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Stories from './components/DraftAPost/stories'
import Home from './components/Home/Home';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { createContext, useState } from "react";
import useIsLogin from './customHooks/isLoggedIn';
import WelcomePage from './components/WelcomePage/WelcomePage';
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
          <Route path='/stories' element={<Stories />} />
        </Routes>
      </BrowserRouter>
    </Data.Provider >
  )
}

export default App;

