
const LogoutPopUp = ({setLogout})=>{
  console.log('heii')
  return(
    <div className="logoutContainer">
      <div className="logoutDetails">
          <h2>confirm to logout</h2>
          <div className="logoutButtons">
            <button onClick={setLogout(false)}>Cancel</button>
            <button >Logout</button>
          </div>
      </div>
    </div>
  )
}
export default LogoutPopUp;