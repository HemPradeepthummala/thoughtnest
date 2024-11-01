import {  useEffect, useState } from "react";
import './DashBoardStyles.css'
import DashBoardStory from "./DashBoardStory";
import DisplayStory from "./DisplayStory";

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
    const [click, setClick] = useState(true);
    return (
        <div className="dashBoard">
            {stories.map(story => {
                return (click ?
                    <DashBoardStory story={story} key={story.id} click={click} setClick={setClick} />
                    : <DisplayStory story={story} setClick={setClick} />);
            }
            )}
        </div>
    );
}
export default DashBoard;