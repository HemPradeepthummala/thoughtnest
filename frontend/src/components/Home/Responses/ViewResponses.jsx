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

const ViewResponses = ({ responses }) => {

  return (
    <div className='responsesContainer'>
      {
        responses.map((response, index) => {
          return (
            <DisplayResponse response={response} key={index} />
          )
        })
      }
    </div>
  )
}



export default ViewResponses;
