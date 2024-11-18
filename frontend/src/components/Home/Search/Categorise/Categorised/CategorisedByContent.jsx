import DashBoardStory from "../../../DashBoardStory";

const CategorisedByContent = ({contentBased}) => {
  return (
    <div className='categorisedByContent'>
      {/* <h2>Categorised By Content</h2> */}
      {
        contentBased.map(story => {
          return <DashBoardStory story={story} key={story.id} />
        })
      }
    </div>
  )
}

export default CategorisedByContent;
