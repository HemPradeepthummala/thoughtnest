import Profile from "./Profile";
import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate()
  const handleOnClick = () => {
    navigate('/');
  };

  return (
    <div className="navBar">
      <h1 className="mainHeading" onClick={handleOnClick}>Medium</h1>
      <input type="search" className="searchBox" placeholder="search" />
      <Link
        to={'/write'}
        className="writeButton"
        state={{
          title: '', content: [
            {
              type: "paragraph",
              data: {
                text: '',
              }
            }
          ]
        }}>
        <img className="writeImage" src="./src/assects/images/edit.png" />write</Link>
      < Profile />
    </div>
  );
}
export default NavBar;