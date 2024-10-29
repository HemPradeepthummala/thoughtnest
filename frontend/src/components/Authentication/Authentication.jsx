const Authentication = () => {
  return (
  <div id="authentication">
    <h1>Welcome page</h1>
    <a href="https://github.com/login/oauth/authorize?client_id={{CLIEND_ID}}"><button>Login using Github</button></a>
  </div>
  )
};

export default Authentication;