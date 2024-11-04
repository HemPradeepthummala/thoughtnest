import './App.css';
import Authentication from './components/Authentication/Authentication';
import NewStoryPage from './components/DraftAPost/NewStoryPage';
import Home from './components/Home/Home';
// import { createBrowserRouter, RouterProvider, } from "react-router-dom";
import { useState, createContext } from "react";
import useIsLogin from './customHooks/isLoggedIn';
export const Data = createContext();


// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <></>,
//   },
// {
//   path: '/authentication',
//   element: <Authentication />
// },
//   {
//     path: '/newStoryPage',
//     element: <NewStoryPage />
//   }
// ]);

function App() {
  const [responseImage, setResponse] = useState(null);
  const isLoggedIn = useIsLogin();
  return (
    <>
      {/* <RouterProvider router={router} /> */}
      <Data.Provider value={{ responseImage, setResponse }}>
        {
          isLoggedIn ? <><Home /><NewStoryPage /></> : <Authentication />
        }
      </Data.Provider>
    </>
  );
}

export default App;

