import { useState, useEffect } from "react";

const useIsLogin = () => {
  const [isLoggedIn, setData] = useState(false);
  console.log(isLoggedIn);

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch('http://localhost:8000/isLoggedIn/', {
        method: "GET",
        credentials: "include",
      });
      const data = await response.json();
      setData(data.isLoggedIn);
    };
    fetchData();
  });

  return isLoggedIn;
};

export default useIsLogin;
