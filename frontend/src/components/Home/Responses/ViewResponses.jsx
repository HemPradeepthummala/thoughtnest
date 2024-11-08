import { getDate } from '../DashBoardStory';

const DisplayResponse = ({ response }) => {
  console.log(response);
  return (
    <div className='response'>
      <div className='responderData'>
        <img src={response.avatar_url} alt="user_image" />
        <div className='responderInfo'>
          <h3>{response.username}</h3>
          <h3 className='Date'>{getDate(response.responded_at)}</h3>
        </div>
      </div>
      <p>{response.response}</p>
    </div>
  )
};

const ViewResponses = ({ responses, setClick }) => {

  return (
    <>
      <div className='responseBackground'></div>
      <div className='responsesContainer'>
        <button onClick={() => {setClick(false)}}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" d="m5 5 7 7m7 7-7-7m0 0 7-7m-7 7-7 7"></path></svg>
        </button>
        {
          responses.map((response, index) => {
            return (
              <DisplayResponse response={response} key={index} />
            )
          })
        }
      </div>
    </>
  )
}



export default ViewResponses;
