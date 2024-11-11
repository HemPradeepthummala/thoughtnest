import { getDate } from '../DashBoardStory';
import { useState, useEffect } from 'react';

const DisplayResponse = ({ response }) => {
  return (
    <>
      <div className='response'>
        <div className='responderData'>
          <img src={response.avatar_url} alt="user_image" />
          <div className='responderInfo'>
            <h3 className='username'>{response.username}</h3>
            <h3 className='date'>{getDate(response.responded_at)}</h3>
          </div>
        </div>
        <p className='responseContent'>{response.response}</p>
      </div>
    </>
  )
};

const ViewResponses = ({ responses, setClick, responseCount, children }) => {

  return (
    <>
      <div className='responsesContainer'>
        <div className='responseHeader'>
          <h2 className='responsesHeading'>Responses ({responseCount})</h2>
          <button onClick={() => { setClick(false) }} className='wrongButton'>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" d="m5 5 7 7m7 7-7-7m0 0 7-7m-7 7-7 7"></path></svg>
          </button>
        </div>
        {children}
        {
          responses.length < 1 ?
            <h2 className='noResponsesFound'>Be the first to respond :)</h2> :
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

export const WriteResponse = ({ storyId, setClick, clicked }) => {
  const [responseData, setResponseData] = useState('');
  const [post, setPost] = useState();
  useEffect(() => {
    const postData = async () => {
      if (responseData === '') {
        return null;
      }
      const responseobject = {
        response: responseData
      };
      const responseFetch = await fetch(`http://localhost:8000/story/${storyId}/response`,
        {
          credentials: 'include',
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'content-type': 'application/json'
          },
          body: JSON.stringify(responseobject)
        })
      console.log(responseFetch);
      setResponseData('');
      setClick(1);
    }
    postData();
  }, [post, clicked])

  return (
    <div className='writeResponseContainer'>
      <textarea className='responseInput' placeholder='Share Your thoughts' value={responseData} onInput={(e) => setResponseData(e.target.value)} />
      <div className='responseButtons'>
        <button className='cancelButton' onClick={() => { setResponseData('') }}>Clear</button>
        <button className='respondButton' onClick={() => {
          setPost(true)
          setClick(true)
        }}>Respond</button>
      </div>
    </div>
  )
}


export default ViewResponses;
