import { useEffect, useState } from "react";
import './AuthenticationStyles.css';

const url = import.meta.env.VITE_API_URL;
const key = import.meta.env.VITE_API_KEY;

const useIsLogin = () => {
  const [isLoggedIn, setData] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('http://localhost:8000/isLoggedIn/');
      const data = await response.json();
      setData(data.isLoggedIn);
    };
    fetchData();
  })

  console.log(isLoggedIn);
  return isLoggedIn;
};

const Authentication = () => {
  useIsLogin();
  return (
    <div id="authentication">
      <a href={`${url}${key}`}><button id="loginUsingGithub">Login using Github</button></a>
    </div>
  )
};

export default Authentication;