import Profile from "./Profile";
import { Link, NavLink, useNavigate } from "react-router-dom";

const NavBar = () => {
  const navigate = useNavigate()
  const handleOnClick = () => {
    navigate('/');
  };

  return (
    <div className="navBar">
      <div className="leftNavBar">
        <h1 className="mainHeading" onClick={handleOnClick}>ThoughtNest</h1>
        <NavLink className="search" to={'search'}>Search</NavLink>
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
          <p className="writeOption">Write</p></Link>
        < Profile />
      </div>
    </div>
  );
}
export default NavBar;