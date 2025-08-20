import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
export const AuthContext=createContext();
import { getLocalStorage, setLocalStorage } from '../utils/localStorage';


function AuthProvider({children}) {
    const [userData,SetUserData]=useState(null);
    useEffect(()=>{
    const employ_data = getLocalStorage("user_data");
    const admin_data = getLocalStorage("admin_data");
    SetUserData({employ_data,admin_data})
    },[])
  return <>
   <AuthContext.Provider value={userData}>
    {children}
    </AuthContext.Provider>
    </>
  
}

export default AuthProvider