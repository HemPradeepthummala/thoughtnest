import DashBoardStory from "../../../DashBoardStory";

const CategorisedByTags = ({tagBased}) => {
  return (
    <div className='categorisedByTags'>
      {/* <h2>Categorised By Tags</h2> */}
      {
        tagBased.map(story => {
          return <DashBoardStory story={story} key={story.id} />
        })
      }
    </div>
  )
}

export default CategorisedByTags;
