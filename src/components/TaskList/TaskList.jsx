import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'
import NewTask from './NewTask'

export default function TaskList({user}) {
  return (
   <div className='flex items-center justify-start'>

    {user.tasks.map(task=>{
      if (task.newTask) {
        return <NewTask user={task} />
      }
      if (task.completed) {
        return<CompleteTask user={task}/>
      }
      if (task.failed) {
        return<FailedTask user={task}/>
      }
    })}

   </div>
  )
}
