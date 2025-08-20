import React from 'react'

import  FailedTask from './FailedTask'
import CompleteTask from './CompleteTask'
import  AcceptTask  from './AcceptTask'
import  NewTask  from './NewTask'


function AllTaskList(data) {
  console.log(data)
  return (
    <div  className='bg-red-500' >
            <AcceptTask />
            <CompleteTask />
            <NewTask />
            <FailedTask />
    </div>
  )
}

export default AllTaskList