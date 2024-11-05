import { useNavigate } from "react-router-dom";

const DashBoardStory = ({ story }) => {
    const getDate = (date) => {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const givenDate = new Date(date);
        const month = givenDate.getMonth();
        return (`${months[month + 1]} ${givenDate.getDate()} ${givenDate.getFullYear()}`)
    }
    const navigate = useNavigate();
    const handleOnClick = (story) => {
        navigate('/displayStory', { state: story })
    }
    return (
        <div className='Story' onClick={() => { handleOnClick(story) }}>
            <p className="author">{story.author}</p>
            <h2 className="storyTitle">{story.title}</h2>
            {Array.isArray(story.content)&&story.content.length>0 ? <p className='intro'>{story.content[0].data.text}</p> : null}
            <p className='Date'>{getDate(story.published_at)}</p>
        </div>
    );
}

export default DashBoardStory;
