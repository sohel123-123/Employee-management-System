import { createContext,useState,useEffect } from "react";
import { GetLocalStorage } from "../utils/localStorage";


export const authContext = createContext();
 const contextProvider = ({children})=>{
    const [userData, setUserData] = useState(null)
    

useEffect(() => {
    
const {employee,admin} = GetLocalStorage()
setUserData({employee,admin})
}, [])

  return ( <authContext.Provider value={userData}>
        {children}
    </authContext.Provider>)
}

export default contextProvider;