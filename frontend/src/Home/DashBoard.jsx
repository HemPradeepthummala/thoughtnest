import { useEffect } from "react";

const DashBoard = () => {
    useEffect(() => {
        const fetchData = async () => {
            const data = await fetch('http://localhost:8000/story/1');
            const response = await data.json();
            console.log(response);
        }
        fetchData();
    }, [])
    return (
        <div className="dashBoard">
            hello
        </div>
    );
}
export default DashBoard;