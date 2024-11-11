import './NewStoryPage.css';
import { NavLink } from 'react-router-dom';
const ProfileDropDown = () => {
  const isActiveFunction = (event) => (event.isActive ? 'grey' : 'black');
  const handleLogout =()=>{
  
  }
  return (
    <>
      <div className="profile-dropdown">
        <NavLink to={'/profile'} className={isActiveFunction}>Profile </NavLink>
        <NavLink to={'/stories'} className={isActiveFunction}> Stories </NavLink>
        <NavLink to={'/logout'} className={isActiveFunction} onClick={handleLogout}> Logout</NavLink>
      </div>
    </>
  );
};

export default ProfileDropDown;
