import { useState, useEffect} from "react";

const CoverImage = ({coverImage, imageClass}) => {
const [imageSrc,setImageSrc] = useState('');
  useEffect(
    () => {
      const fetchImage = async () => {
          const imageResponse = await fetch(`http://localhost:8000/coverImage/${coverImage}`, {
            credentials: 'include',
            method: 'GET'
          });
          setImageSrc(imageResponse.url);
      }
      fetchImage()
    }, [])

  return (
    <img className={imageClass} alt='' src={imageSrc} />
  );
}

export default CoverImage;