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
        <div className="searchBox">
          <label htmlFor="searchBoxInputId">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M4.092 11.06a6.95 6.95 0 1 1 13.9 0 6.95 6.95 0 0 1-13.9 0m6.95-8.05a8.05 8.05 0 1 0 5.13 14.26l3.75 3.75a.56.56 0 1 0 .79-.79l-3.73-3.73A8.05 8.05 0 0 0 11.042 3z" clipRule="evenodd"></path></svg>
          </label>
          <input type="search" id="searchBoxInputId" className="searchBoxInput" placeholder="search" />
        </div>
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