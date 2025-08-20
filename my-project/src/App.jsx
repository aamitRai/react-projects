import './App.css'
import "tailwindcss";
import Login from './components/Auth/Login';
import React, { useContext, useState } from 'react';
import EmployDashboard from './components/Dashboard/EmployDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import { useEffect } from 'react';
import { AuthContext } from './context/AuthProvider';
// import { setLocalStorage } from './utils/localStorage';
function App() {
  const [user, setuser] = useState(null)
  console.log("✅ App component rendered");
  //     useEffect(() => {
  //       setLocalStorage();
  //       // const data=getLocalStorage();
  //       console.log("data",data)
  // }, []);
  const user_data = useContext(AuthContext)
  console.log("data", user_data)
  console.log("\nUser Data =>", {
    employees: user_data?.employ_data,
    admin: user_data?.admin_data,
  });
  const handleLogin = (email, password) => {
    if (user_data) {
      const employ_data = user_data.employ_data;
      const isEmploy = employ_data.find((data) => {
        return data.name === email && data.password === password;
      });
      if (isEmploy) {
        localStorage.setItem("logged_IN_USER",JSON.stringify(isEmploy.role))
        localStorage.setItem("logged_IN_USER_DATA",JSON.stringify(isEmploy))

        console.log("employ login")
        setuser('employ')
      } else {
        const data = user_data.admin_data;
        const isAdmin = data.find((data) => {
          return data.name === email && data.password === password;
        });
        if (isAdmin) {
        localStorage.setItem("logged_IN_USER",JSON.stringify(isAdmin.role))
        localStorage.setItem("logged_IN_USER_DATA",JSON.stringify(isAdmin))
          console.log("admin login")
          setuser('admin')
        }
        else {
          alert("Invalid Credentials")
        }
      }
      

    }
  }
    const data=JSON.parse(localStorage.getItem('logged_IN_USER_DATA'))

  return <>
    {!user ? <Login handleLogin={handleLogin} /> : ''}
    {user == 'employ' ? <EmployDashboard  data={data}/> : ''}
    {user == 'admin' ? <AdminDashboard  data={data}/> : ''}
  </>
}

export default App
