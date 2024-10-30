const fetchLogin = async () => {
  const response = await fetch('http://localhost:8000/isLoggedIn/');
  const data = await response.json();
  console.log(data.isLoggedIn);
}

const Authentication = () => {
  fetchLogin();
  return (
    <div id="authentication">
      <h1>Welcome page</h1>
      <a href={`https://github.com/login/oauth/authorize?client_id={{CLIENT_ID}}`}><button>Login using Github</button></a>
    </div>
  )
};

export default Authentication;