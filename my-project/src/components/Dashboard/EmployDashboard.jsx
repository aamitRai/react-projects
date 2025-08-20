import React, { useState } from 'react'
// import { useState } from 'react';
import TaskList from '../core/TaskList'
import Header from '../core/Header'
import AllTaskList from '../Tasklist/AllTaskList'


const EmployDashboard = (data) => {
  console.log("data",data)
    // const [newTask,setNew]=useState(0);
  return   <>
    <Header data={data.data}/>
    <TaskList  data={data.data}/>
    <AllTaskList/>
    </>
  
}

export default EmployDashboard