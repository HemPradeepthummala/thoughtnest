import { useEffect, useState } from "react";
import './DashBoardStyles.css'
import DashBoardStory from "./DashBoardStory";

const DashBoard = () => {
    const [stories, setStories] = useState([{ id: 2 }]);
    useEffect(() => {
        const fetchuser = async () => {
            const response = await fetch('http://localhost:8000/user/dashboard', {
                method: 'GET',
                credentials: 'include'
            })
            const data = await response.json();
            setStories(data.stories);
        }
        fetchuser();
    }, [])

    return (
        <div className="dashBoard">
            <h4 className="forYou">For You</h4>
            {stories.map(story => {
                return <DashBoardStory story={story} key={story.id} />;
            }
            )}
        </div>
    );
}
export default DashBoard;