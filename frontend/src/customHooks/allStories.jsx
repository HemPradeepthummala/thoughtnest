import { useEffect, useState } from "react";

const useGetStories = () => {
  const [allStories, setStories]  = useState({stories:[]});

  useEffect(() => {
    const fetchStories = async () => {
      const response = await fetch('http://localhost:8000/user/dashboard', {
        method: 'GET',
        credentials: 'include'
      });
      const data = await response.json();
      setStories(data);
    };
    fetchStories();

  },[]);
  
  return allStories;
};

export default useGetStories;
