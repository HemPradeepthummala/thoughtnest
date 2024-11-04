import { useLocation } from "react-router-dom";

const DisplayStory = () => {
    const getDate = (date) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const givenDate = new Date(date);
        const month = givenDate.getMonth();
        return (`${months[month + 1]} ${givenDate.getDate()}, ${givenDate.getFullYear()}`)
    }
    const location = useLocation();
    const story = location.state;
    
    return (
        <div className="displaystory">
            <h1 className="StoryDisplayTitle">{story.story.title}</h1>
            <h3 >{getDate(story.story.published_at)}</h3>
            <h3>{story.story.author}</h3>
            <p>{story.story.content[0].data.text}</p>
        </div>
    )
}
export default DisplayStory;