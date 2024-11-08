import { getDate } from '../DashBoardStory';

const DisplayResponse = ({ response }) => {
  console.log(response);
  return (
    <div className='response'>
      <div className='responderData'>
        <img src={response.avatar_url} alt="user_image" />
        <div className='responderInfo'>
          <h3 className='username'>{response.username}</h3>
          <h3 className='date'>{getDate(response.responded_at)}</h3>
        </div>
      </div>
      <p>{response.response}</p>
    </div>
  )
};

const ViewResponses = ({ responses, setClick, responseCount }) => {

  return (
    <>
      <div className='responsesContainer'>
        <div className='responseHeader'>
        <h2 className='responsesHeading'>Responses ({responseCount})</h2>
        <button onClick={() => {setClick(false)}} className='wrongButton'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" d="m5 5 7 7m7 7-7-7m0 0 7-7m-7 7-7 7"></path></svg>
        </button>
        </div>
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
