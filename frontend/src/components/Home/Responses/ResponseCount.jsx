import { useEffect, useState } from 'react'
import './ResponseStyles.css'
import ViewResponses from './ViewResponses';
import { WriteResponse } from './ViewResponses';
const ResponseCount = ({ storyId, clicked, setClick }) => {
  const [response, setResponse] = useState([]);
  const [responseCount, setResponseCount] = useState(0);
  // const [clapsCount, setClapsCount] = useState(0);

  useEffect(() => {
    const fetchAPI = async () => {
      const response = await fetch(`http://localhost:8000/story/${storyId}/responses`);
      const data = await response.json();
      console.log(data);
      setResponse(data.responses);
      setResponseCount(data.story.responsesCount);
      // setClapsCount(data.story.clapsCount)
    }
    fetchAPI();
    console.log(responseCount);
    console.log(response);
  }, [clicked]);


  return (
    <>
      <div className='responsesCount' onClick={() => setClick(true)}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" ><path fill='#6B6B6B' d="M18.006 16.803c1.533-1.456 2.234-3.325 2.234-5.321C20.24 7.357 16.709 4 12.191 4S4 7.357 4 11.482c0 4.126 3.674 7.482 8.191 7.482.817 0 1.622-.111 2.393-.327.231.2.48.391.744.559 1.06.693 2.203 1.044 3.399 1.044.224-.008.4-.112.486-.287a.49.49 0 0 0-.042-.518c-.495-.67-.845-1.364-1.04-2.057a4 4 0 0 1-.125-.598zm-3.122 1.055-.067-.223-.315.096a8 8 0 0 1-2.311.338c-4.023 0-7.292-2.955-7.292-6.587 0-3.633 3.269-6.588 7.292-6.588 4.014 0 7.112 2.958 7.112 6.593 0 1.794-.608 3.469-2.027 4.72l-.195.168v.255c0 .056 0 .151.016.295.025.231.081.478.154.733.154.558.398 1.117.722 1.659a5.3 5.3 0 0 1-2.165-.845c-.276-.176-.714-.383-.941-.59z"></path></svg>
        {(responseCount > 0) && <h3>{responseCount}</h3>}
      </div>
      {clicked && <>
        <ViewResponses responseCount={responseCount} responses={response} setClick={setClick} >
          <WriteResponse storyId={storyId} setClick={setClick} clicked={clicked} />
        </ViewResponses>
        <div className='responseBackground' onClick={() => setClick(false)}></div>
      </>}
    </>
  )
}

export default ResponseCount;
