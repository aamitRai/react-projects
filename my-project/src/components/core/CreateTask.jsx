import React from 'react'

const CreateTask = () => {
    return (
            <>
            <form>
                Task Title
                <input type="text" /> <br />
                Description
                <textarea></textarea> <br />
                Date
                <input type="date" /> <br />
                Assign To
                <input type="text" /> <br />
                Category
                <input type="text" /> <br />
                <br />
                <button type='submit'>
                    Create Task
                </button>
            </form>
        </>
    )
}

export default CreateTask