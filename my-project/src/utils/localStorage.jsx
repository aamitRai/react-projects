const employ_data = [
    {
        "id": 1,
        "name": "employ1@gmail.com",
        "password": "alice1",
        "role":"employe",
        "task": [{
            "active": true,
            "newTask": true,
            "completed": false,
            "failed": false,
            "taskTitle": "Update website1",
            "taskDescription": "Revamp the homepage design",
            "taskDate": "2024-10-12",
            "category": "Design"
        }]

    },
    {
        "id": 2,
        "name": "employ2@gmail.com",
        "password": "alice2",
        "role":"employe",
        "task": [{
            "active": true,
            "newTask": true,
            "completed": false,
            "failed": false,
            "taskTitle": "Update website2",
            "taskDescription": "Revamp the homepage design",
            "taskDate": "2024-10-12",
            "category": "Design"
        }]
    },
    {
        "id": 3,
        "name": "employ3@gmail.com",
        "password": "alice3",
        "role":"employe",
        "task": [{
            "active": true,
            "newTask": true,
            "completed": false,
            "failed": false,
            "taskTitle": "Update website3",
            "taskDescription": "Revamp the homepage design",
            "taskDate": "2024-10-12",
            "category": "Design"
        }]
    },
    {
        "id": 4,
        "name": "employ4@gmail.com",
        "password": "alice4",
        "role":"employe",
        "task": [{
            "active": true,
            "newTask": true,
            "completed": false,
            "failed": false,
            "taskTitle": "Update website4",
            "taskDescription": "Revamp the homepage design",
            "taskDate": "2024-10-12",
            "category": "Design"
        }]
    },
    {
        "id": 5,
        "name": "employ5@gmail.com",
        "password": "alice5",
        "role":"employe",
        "task": [{
            "active": true,
            "newTask": true,
            "completed": false,
            "failed": false,
            "taskTitle": "Update website5",
            "taskDescription": "Revamp the homepage design",
            "taskDate": "2024-10-12",
            "category": "Design"
        }]
    },

]

const admin_data = [{
    "id": 6,
    "name": "amit@rai",
    "password": "alice6",
        "role":"admin",

}]
export const setLocalStorage = () => {
    const data = localStorage.getItem("user_data")
    if (!data) {
        localStorage.setItem("user_data", JSON.stringify(employ_data))
        localStorage.setItem("admin_data", JSON.stringify(admin_data))
    }
}

export const getLocalStorage = (key) => {
    return JSON.parse(localStorage.getItem(key))
}