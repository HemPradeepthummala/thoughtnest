// const DisplayStory = ({ story, setClick }) => {
//     const getDate = (date) => {
//         const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
//         const givenDate = new Date(date);
//         const month = givenDate.getMonth();
//         return (`${months[month + 1]} ${givenDate.getDate()}, ${givenDate.getFullYear()}`)
//     }
//     console.log()
//     return (
//         <div className="displaystory">
//             <button onClick={()=>{
//                 setClick(true);
//             }}>close</button>
//             <h1 className="StoryDisplayTitle">{story.title}</h1>
//             <h3 >{getDate(story.published_at)}</h3>
//             <h3>{story.author}</h3>
//             <p>{story.content[0].data.text}</p>
//         </div>
//     )
// }
// export default DisplayStory;