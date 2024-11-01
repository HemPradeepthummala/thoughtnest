import './App.css';
import Authentication from './components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Home from './Home/Home';
import { useState, createContext, useEffect } from "react";
export const Data = createContext();

const useIsLogin = () => {
  const [isLoggedIn, setData] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('http://localhost:8000/isLoggedIn/', {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();
      setData(data.isLoggedIn);
    };
    fetchData();
  })

  return isLoggedIn;
};


function App() {
  const [responseImage, setResponse] = useState(null);
  const isLoggedIn = useIsLogin();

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

