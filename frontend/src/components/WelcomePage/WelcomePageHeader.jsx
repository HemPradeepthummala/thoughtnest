const clientId = import.meta.env.VITE_CLIENT_ID;

const WelcomePageHeader = () => {
  return (
    <div id='welcomePageHeader'>
      <h1 className="mainHeading">Medium</h1>
      <a href={`https://github.com/login/oauth/authorize?client_id=${clientId}`}><button id="loginUsingGithub">Login using Github</button></a>
    </div>
  )
}

export default WelcomePageHeader;
