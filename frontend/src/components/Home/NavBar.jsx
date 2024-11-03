import { useState } from "react";
import Profile from "./Profile";
const NavBar = () => {
    const [write,setWrite]=useState(false);
    return (
        <div className="navBar">
            <h1 className="title">MEDIUM</h1>
            <input type="search" className="searchBox" placeholder="search" />
            <div className="writeButton" onClick={()=>{setWrite(true)}}><img className="writeImage" src="./src/assects/images/edit.png"/>write</div>
            < Profile />
            {write}
        </div>
    );
}
export default NavBar;