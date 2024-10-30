import NavBar from "./NavBar";
import DashBoard from "./DashBoard";
import './Home.css';
import { useContext, useEffect } from "react";
import { ProfilePic } from "./profilecontext";


const Home = () => {
    const {responseImage, setResponse} = useContext(ProfilePic)
    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch('http://localhost:8000/user/dashboard');
            const response = await data.json();
            // console.log(responseImage);
            setResponse(response.avatar_url);
        }
        fetchData();
    },[responseImage, setResponse]);

    return (
        <>
            <NavBar />
            <DashBoard />
        </>
    );
};

export default Home;