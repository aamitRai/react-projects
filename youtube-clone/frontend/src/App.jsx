import React from 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home/Home'
const App = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  return (
    <>   
      <Navbar setSidebarOpen={setSidebarOpen}></Navbar>
      <Home sidebarOpen={sidebarOpen}></Home>
    </>


  )
}

export default App