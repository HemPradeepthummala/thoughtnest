import './AuthenticationStyles.css';
import AuthenticationBackground from "./AuthenticationBackground";
const clientId = import.meta.env.VITE_CLIENT_ID;

const Authentication = () => {

  return (
    <>
      <AuthenticationBackground />
      <div id="authentication">
        <h1>Welcome to Medium!</h1>
        <a href={`https://github.com/login/oauth/authorize?client_id=${clientId}`}><button id="loginUsingGithub">Login using Github</button></a>
      </div>
    </>
  )
};

export default Authentication;