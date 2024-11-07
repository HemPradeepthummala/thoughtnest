import { useNavigate } from "react-router-dom";

export const getDate = (date) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const givenDate = new Date(date);
  const month = givenDate.getMonth();
  return (`${months[month]} ${givenDate.getDate()} ${givenDate.getFullYear()}`)
}
const DashBoardStory = ({ story }) => {
  const navigate = useNavigate();

  const handleOnClick = (story) => {
    navigate(`/displayStory/${story.id}/${false}`)
  }

  return (
    <div className='Story' onClick={() => { handleOnClick(story) }}>
      <AuthorData  data={story}/>
      <h2 className="storyTitle">{story.title}</h2>
      {Array.isArray(story.content) && story.content.length > 0 ? <p className='intro'>{story.content[0].data.text}</p> : null}
      <h3 className="Date">{getDate(story.published_at)}</h3>
    </div>
  );
};
export const AuthorData = ({ data }) => {
  const url = `https://avatars.githubusercontent.com/u/${data.authorId}?v=4`
  return <div className='authorData'>
    <img src={data.avatar_url || url} alt='' className="profilePi" />
    <div className="authorDetails">
    <h3 className="author">{data.author}</h3>
    </div>
  </div>
}

export default DashBoardStory;
