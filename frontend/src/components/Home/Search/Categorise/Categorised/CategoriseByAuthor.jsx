import DashBoardStory from "../../../DashBoardStory";

const CategoriseByAuthor = ({authorBased}) => {

  return (
    <div id="categorisedByAuthor">
      {/* <h2>Categorised By Author</h2> */}
      { 
        authorBased.map(story => {
          return <DashBoardStory story={story} key={story.id} />
        })
      }
    </div>
  )
}

export default CategoriseByAuthor
