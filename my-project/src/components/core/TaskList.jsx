import React from 'react'
const TaskList = () => {
    return <>
        <div className='flex'>
            <div className='gap-5'>
                <h3>0</h3>
                <h3>New Task</h3>
            </div>
        <div className='gap-5 px-5 py-5'>
            <h3>0</h3>
            <h3>Accepted</h3>
        </div>

        <div className='gap-5 px-5 py-5'>
            <h3>0</h3>
            <h3>Completed</h3>
        </div>

        <div className='gap-5'>
            <h3>0</h3>
            <h3>Failed</h3>
        </div>
    </div >

       
    </>
}

export default TaskList