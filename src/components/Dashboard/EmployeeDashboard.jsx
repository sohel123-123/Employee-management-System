import React from 'react'
import Headers from '../others/headers'
import TaskListNumber from '../others/TaskListNumber'
import TaskList from '../TaskList/TaskList'
export default function EmployeeDashboard({user,changeUser}) {
  console.log("user",user)
  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
      
      <Headers changeUser={changeUser} user={user}/>
      <TaskListNumber user={user}/>
      <TaskList user={user}/>
    </div>
  )
}
