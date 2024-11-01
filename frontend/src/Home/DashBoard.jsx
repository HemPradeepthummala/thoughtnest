import { useEffect, useState } from "react";
const DashBoard = () => {
    const [dasboard, setDashboardData] = useState(null);
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await fetch('http://localhost:8000/user/dashboard',{
                    method:'Get',
                    credentials:'include'
                });
                console.log(response.json());
                await setDashboardData(response.json())
                console.log(dasboard);
            }
            catch (err) {
                console.log(err);
            }
        }
        fetchUserData();
    }, [])
    return (
        <div className="dashBoard">

        </div>
    );
}
export default DashBoard;