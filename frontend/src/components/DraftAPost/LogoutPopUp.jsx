import { useNavigate } from "react-router-dom";

const LogoutPopUp = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
      const response = await fetch('http://localhost:8000/user/logout', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'Content-Type': 'application/json',
        },
        credentials: 'include',
      });

      if (response.ok) {
        navigate('/Welcomepage');
      } 
      else {
        console.error('Logout failed');
      }
  };

  return (
    <div className="logoutContainer">
      <div className="logoutDetails">
        <h2>Are you sure, <br/> you want to log out?</h2>
        <div className="logoutButtons">
          <button onClick={() => navigate(-1)} className="closeLogoutButton">Cancel</button>
          <button onClick={handleLogout}className="LogoutButton">Logout</button>
        </div>
      </div>
    </div>
  );
};

export default LogoutPopUp;
