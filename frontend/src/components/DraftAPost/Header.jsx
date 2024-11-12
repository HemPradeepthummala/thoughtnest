import Profile from '../Home/Profile';
import {  useContext,useState } from 'react';
import { PublishStory } from './NewStoryPage';
import {  useNavigate } from 'react-router-dom';
import Publish from './publish.jsx'

const Header = () => {
  const { isSaved, saveDraft} = useContext(PublishStory);
  const [click,setClick] = useState(false);
  const navigate=useNavigate();
  const handlePublishClick = () => {
    saveDraft(true);
     setTimeout(()=>setClick(true),0)
    setClick(true);
  };
  return (
    <div className="HeaderOfNewStoryPage">
      <div className='leftNavBar'>
        <h1 className='mainHeading' onClick={() => navigate('/')}>Medium</h1>
        <p className='draftStatus'>Draft {isSaved}</p>
      </div>
      <div className='rightNavBar'>
        <button className="writeOption" onClick={handlePublishClick}>Publish</button>
        {click && <Publish />}
        {/* <p className="dots"><img src="./src/assects/images/more.png" className="threeDots" alt="More Options" /></p>
        <p><img src="./src/assects/images/bell.png" className="bellIcon" alt="Notification Bell" /></p> */}
        <Profile></Profile>
      </div>
    </div>
  );
};

export default Header;
