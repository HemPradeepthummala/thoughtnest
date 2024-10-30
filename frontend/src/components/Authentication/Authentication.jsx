const url = import.meta.env.VITE_API_URL;
const key = import.meta.env.VITE_API_KEY;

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
      <a href={`${url}${key}`}><button>Login using Github</button></a>
    </div>
  )
};

export default Authentication;