import './NewStoryPage.css';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import LogoutPopUp from './LogoutpopUp';

const ProfileDropDown = () => {
  
  const [DisplayLogout, setDisplayLogout] = useState(false);
  const isActiveFunction = (event) => event.isActive ?  'grey':'black';
  const logout=()=>{
    setDisplayLogout(true);
  }
  return (
     <>
      <div className="profile-dropdown">
        <NavLink to={'/profile'} className={isActiveFunction} >Profile</NavLink>
        <NavLink to={'/stories'} className={isActiveFunction}>Stories</NavLink>
        <button onClick={logout}>Logout</button>
         {DisplayLogout && <LogoutPopUp setLogout={setDisplayLogout}/>}
      </div>
    </>
  );
};

export default ProfileDropDown;
