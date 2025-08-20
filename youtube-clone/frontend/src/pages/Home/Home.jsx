import React from 'react'
import './Home.css'
import Sidebar from '../../components/Sidebar/Sidebar'
import Feed from '../../components/Feed/Feed'
const Home = ({sidebarOpen}) => {

  return (
    <>
      <div className="home-container">
      <Sidebar sidebarOpen={sidebarOpen} />
      <Feed />
    </div>
    </>
  )
}
export default Home