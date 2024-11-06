import './NewStoryPage.css';
import { NavLink } from 'react-router-dom';


const ProfileDropDown = () => {
  const isActiveFunction = (event) => event.isActive ? 'black' : 'grey';

  return (
    <>
      <div className="profile-dropdown">
        {/* <Link to={'/Write'}><p className='Abc'>Write</p></Link> */}
        <NavLink to={'/profile'} className={isActiveFunction} >Profile</NavLink>
        {/* <p>Library</p> */}
        <NavLink to={'/stories/drafts'} className={isActiveFunction}>Stories</NavLink>
        {/* <p>Stats</p>
        <p>Settings</p>
        <p>Refine recommendations</p>
        <p>Manage publications</p>
        <p>Help</p>
        <p>Apply to the Partner Program</p>
        <p>Become a member</p>
        <p>Sign out</p> */}
      </div>
    </>
  );
};

export default ProfileDropDown;
