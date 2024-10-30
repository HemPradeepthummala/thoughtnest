import Profile from "./Profile";
const NavBar = () => {
    return (
        <div className="navBar">
            <h1 className="title">MEDIUM</h1>
            <input type="search" className="searchBox" placeholder="search" />
            < Profile />
        </div>
    );
}

export default NavBar;