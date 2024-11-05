import Profile from '../Home/Profile';
import { useState, useContext } from 'react';
import Publish from '../Publishing/publish';
import { PublishStory } from './NewStoryPage';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const [click, setClick] = useState(false);
  const { isSaved } = useContext(PublishStory);
  const navigate = useNavigate();

  const handleClick = () => {
    setClick(true);
    setTimeout(() => {
      setClick(false);
    }, 0);
  }

  return (
    <div className="HeaderOfNewStoryPage">
      <div>
        <h1 className='mainHeading' onClick={() => navigate('/')}>Medium</h1>
        <p>Draft {isSaved}</p>
      </div>
      <div>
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
