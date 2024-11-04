import Authentication from "./Authentication/Authentication";
import WelcomePageHeader from "./WelcomePageHeader";
import './WelcomePageStyles.css';

const WelcomePage = () => {
  return (
    <div id='WelcomePage'>
      <WelcomePageHeader />
      <Authentication />
    </div>
  )
}

export default WelcomePage;
