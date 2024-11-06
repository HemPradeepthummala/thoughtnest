import Profile from '../Home/Profile';
import {  useContext } from 'react';
import { PublishStory } from './NewStoryPage';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const { isSaved } = useContext(PublishStory);
  const navigate=useNavigate();
  return (
    <div className="HeaderOfNewStoryPage">
      <div className='leftNavBar'>
        <h1 className='mainHeading' onClick={() => navigate('/')}>Medium</h1>
        <p className='draftStatus'>Draft {isSaved}</p>
      </div>
      <div>
        <Link to={'/Publish'}><button className="publish" >Publish</button></Link>
      <div className='rightNavBar'>
        <button className="publish" onClick={() => handleClick()}>Publish</button>
        {click && <Publish />}
        <p className="dots"><img src="./src/assects/images/more.png" className="threeDots" alt="More Options" /></p>
        <p><img src="./src/assects/images/bell.png" className="bellIcon" alt="Notification Bell" /></p>
        <Profile></Profile>
      </div>
    </div>
  );
};

export default Header;
