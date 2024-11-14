import './NewStoryPage.css';
import { NavLink } from 'react-router-dom';
const ProfileDropDown = () => {
  const isActiveFunction = (event) => (event.isActive ? 'grey' : 'white');
  
  return (
    <>
      <div className="profile-dropdown">
        <NavLink to={'/profile/following'} className={isActiveFunction}>Profile </NavLink>
        <NavLink to={'/stories/drafts'} className={isActiveFunction}> Stories </NavLink>
        <NavLink to={'/logout'} className={isActiveFunction} > Logout</NavLink>
      </div>
    </>
  );
};

export default ProfileDropDown;
