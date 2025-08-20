import React from 'react'
import Header from '../core/Header'
import CreateTask from '../core/CreateTask'

function AdminDashboard(data) {
  console.log("admin dahboard data",data)

    return (

        <>
            <Header data={data.data}/>
           <CreateTask/>
        </>
    )
}

export default AdminDashboard