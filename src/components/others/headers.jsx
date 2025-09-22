import React from 'react'

export default function Headers({user,changeUser}) {
  function handleUserLogout() {
     localStorage.setItem("loggedInUser",'')
     changeUser('')
    // window.location.reload()
  }
  return (
    <div className='flex direction-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello <br/> <span className='text-3xl font-semibold'>
        {/* {user.firstname} */}
        username
        👋</span></h1>
      <button 
      onClick={handleUserLogout} 
      className='bg-red-600 text-white px-5 py-2 rounded-sm text-lg font-medium'>Log out</button>
    </div>
  )
}
