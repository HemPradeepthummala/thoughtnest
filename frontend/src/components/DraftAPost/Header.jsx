import Profile from '../Home/Profile';
import { Link } from 'react-router-dom';

const Header = ({isSaved}) => {
  return (
    <div className="HeaderOfNewStoryPage">
      <div>
        <Link to={'/'} className='writePageHeading'><h1>Medium</h1></Link>
        <p>Draft {isSaved}</p>
      </div>
      <div>
        <button className="publish">Publish</button>
        <p className="dots"><img src="./src/assects/images/more.png" className="threeDots" alt="More Options" /></p>
        <p><img src="./src/assects/images/bell.png" className="bellIcon" alt="Notification Bell" /></p>
        <Profile></Profile>
      </div>
    </div>
  );
};

export default Header;
