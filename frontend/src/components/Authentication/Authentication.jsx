import './AuthenticationStyles.css';
import AuthenticationBackground from "./AuthenticationBackground";
import { Link } from 'react-router-dom';
const clientId = import.meta.env.VITE_CLIENT_ID;

const Authentication = () => {

  return (
    <>
      <div id="authentication">
        <a href={`https://github.com/login/oauth/authorize?client_id=${clientId}`}><button id="loginUsingGithub">Login using Github</button></a>
      </div>
    </>
  )
};

export default Authentication;