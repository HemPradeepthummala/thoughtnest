import { useState, createContext } from "react";
export const ProfilePic = createContext();

const Data = () => {
    const [responseImage, setResponse] = useState(null);
    return (
        <ProfilePic.Provider value={{ responseImage, setResponse }}>
            
        </ProfilePic.Provider>
    )
};
export default Data;
