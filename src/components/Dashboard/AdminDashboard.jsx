import React from 'react'
import Headers from '../others/headers'
import CreateTask from '../others/createTask'
import AllTask from '../others/AllTask'
export default function AdminDashboard({changeUser}) {
    return (
        <div className='h-screen w-full p-7'>
           <Headers changeUser={changeUser}/>
           <CreateTask/>
           <AllTask/>
        </div>
    )
}
