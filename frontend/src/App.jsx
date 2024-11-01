import './App.css';
import Authentication from './components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Home from './Home/Home';
import isLoggedIn from './customHooks/isLoggedIn';
import { useState, createContext } from "react";
export const Data = createContext();


function App() {
  const [responseImage, setResponse] = useState(null);

  return (
    <>
      <Data.Provider value={{ responseImage, setResponse }}>
        {
          !isLoggedIn ? <Authentication /> : <><Home /><NewStoryPage /></>
        }
      </Data.Provider>
    </>
  );
}

export default App;

