const SelectCategorise = ({setCategoriseBy}) => {
  const doCategoriseOption=(event)=>{
    setCategoriseBy(event.target.value);
  }

  return (
    <select name="" className="selectCategorise" onChange={doCategoriseOption}>
      <option value="default">Default</option>
      <option value="categoriseByAuthor">Categorise By Author</option>
      <option value="categoriseByTags">Categorise By Tags</option>
      <option value="categoriseByContent">Categorise By Content</option>
    </select>
  )
}

export default SelectCategorise;
