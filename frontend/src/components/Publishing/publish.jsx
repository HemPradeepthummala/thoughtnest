import { useEffect} from "react";

const Publish = () => {
  useEffect(() => {
    const fetchApi = async () => {
      const response = fetch('http://localhost:8000/user/stories',
        {method:'GET',
          credentials:'include'
        });
        const data = await (await response).json();
        const responsedata = fetch(`http://localhost:8000/story/${data.drafts[0].id}/publish`, {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify()
      });
      console.log(responsedata);
    }
    fetchApi();
  }, [])

  return (
    <>
    </>
  );
}

export default Publish;