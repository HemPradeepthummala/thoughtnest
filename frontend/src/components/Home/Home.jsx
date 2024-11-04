import NavBar from "./NavBar";
import DashBoard from "./DashBoard";
import './Home.css';
import { useContext, useEffect } from "react";
import { Data } from "../../App";


const Home = () => {
    const { responseImage, setResponse } = useContext(Data)
    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch('http://localhost:8000/user/dashboard',
                {
                    method: 'GET',
                    credentials: 'include'
                }
            );
            const response = await data.json();
            // console.log(responseImage
            setResponse(response.avatar_url);
        }
        fetchData();
    }, [responseImage, setResponse]);

    return (
        <>
            <NavBar />
            <DashBoard />
        </>
    );
};

export default Home;