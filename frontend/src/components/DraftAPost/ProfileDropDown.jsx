import './NewStoryPage.css';
import { Link } from 'react-router-dom';
const ProfileDropDown = () => {
  return (
    <>
      <div className="profile-dropdown">
        {/* <Link to={'/Write'}><p className='Abc'>Write</p></Link> */}
        <Link to = {'/profile'} >Profile</Link>
        {/* <p>Library</p> */}
        <Link to={'/stories'} className='write_path'>Stories</Link>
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
