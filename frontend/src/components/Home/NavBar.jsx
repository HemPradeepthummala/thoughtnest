import Profile from "./Profile";
import { Link, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate()
  const handleOnClick = () => {
    navigate('/');
  };

  return (
    <div className="navBar">
      <div className="leftNavBar">
        <h1 className="mainHeading" onClick={handleOnClick}>Medium</h1>
        <button className="searchBox">Search</button>
                    {/* <input type="search" id="searchBoxInputId" className="searchBoxInput" placeholder="search" /> */}
      </div>
      <div className="rightNavBar">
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
          <p className="writeOption">write</p></Link>
        < Profile />
      </div>
    </div>
  );
}
export default NavBar;