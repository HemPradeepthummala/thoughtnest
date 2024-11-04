import  { useState } from 'react';
import Draftstories from './stories';
import './NewStoryPage.css'
const ProfileDropDown = () => {
  const [isDisplayStories, setIsDisplayStories] = useState(false);
  return (
    <>
      <div className="profile-dropdown">
        <p>Write</p>
        <p>Profile</p>
        <p>Library</p>
        <p onClick={() => setIsDisplayStories(true)}>Stories</p>
        <p>Stats</p>
        <p>Settings</p>
        <p>Refine recommendations</p>
        <p>Manage publications</p>
        <p>Help</p>
        <p>Apply to the Partner Program</p>
        <p>Become a member</p>
        <p>Sign out</p>
      </div>
      {isDisplayStories && <Draftstories />}
    </>
  );
};

export default ProfileDropDown;
