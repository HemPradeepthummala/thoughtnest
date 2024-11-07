import Authentication from "./Authentication/Authentication";
import Footer from "./Footer";
import WelcomePageHeader from "./WelcomePageHeader";
import './WelcomePageStyles.css';

const WelcomePage = () => {
  return (
    <div id='welcomePage'>
      <WelcomePageHeader />
      <div id="welcomePageBody">
        <h1 id="contentHeading">Human stories & ideas</h1>
        <h2 id="content">A place to read, write, and deepen your understanding...</h2>
        <Authentication />
      </div>
      <Footer />
    </div>
  )
}

export default WelcomePage;
