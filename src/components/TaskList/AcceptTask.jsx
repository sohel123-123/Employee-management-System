import React from 'react'

export default function AcceptTask({user}) {
  return (
    
     <div id='tasklist' className='h-[55%] overflow-x-auto w-full py-5  mt-10 flex items-end justify-start gap-5 flex-nowrap'>
      <div className='h-full w-[300px] p-5 bg-red-400 rounded-xl flex-shrink-0'>
        <div className='flex justify-between items-center'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{user.category}</h3>
        <h4 className='text-sm'>{user.date}</h4>
        </div>
      <h2 className='mt-5 text-2xl font-semibold'>{user.title}</h2>
      <p className='text-sm mt-2'>{user.description}</p>
      <div className='flex justify-between mt-4'>
        <button className='bg-green-500 text-sm'>Mark as Complete</button>
        <button className='bg-red-500 text-sm'>Mark as Failed</button>
      </div>
      </div>
    </div>
    
  )
}
