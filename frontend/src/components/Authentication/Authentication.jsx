import './AuthenticationStyles.css';
import AuthenticationBackground from "./AuthenticationBackground";
const url = import.meta.env.VITE_API_URL;
const key = import.meta.env.VITE_API_KEY;


const Authentication = () => {

  return (
    <>
      <AuthenticationBackground />
      <div id="authentication">
        <h1>Welcome to Medium!</h1>
        <a href={`${url}${key}`}><button id="loginUsingGithub">Login using Github</button></a>
      </div>
    </>
  )
};

export default Authentication;