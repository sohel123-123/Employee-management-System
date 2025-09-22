import React from 'react'
import { GetLocalStorage } from '../../utils/localStorage'

export default function Login({handleLogin}) {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')

    function handleSubmit(e) {
        e.preventDefault()
        GetLocalStorage()
        handleLogin(email,password)
        setEmail('')
        setPassword('')
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className="border-2 p-20 border-emerald-600 rounded-xl">
        <form onSubmit={(e)=>{handleSubmit(e)}} className='flex flex-col items-center justify-center '>
            <input required className='border-2 border-emerald-600 rounded-full py-3 px-5 text-xl  outline-none bg-transparent placeholder:text-gray-400' type="email" placeholder='Enter your email'
             name={email}
             onChange={(e)=>setEmail(e.target.value)}/>
            <input required className='border-2 border-emerald-600 rounded-full py-3 px-5 text-xl  outline-none bg-transparent placeholder:text-gray-400 mt-3' type="password" placeholder='Enter password'
             name={password}
             onChange={(e)=>setPassword(e.target.value)}/>
            <button type='submit' className=' mt-5 border-none bg-emerald-600 rounded-full py-3 px-5 text-xl text-white outline-none placeholder-white'>Log in</button>
        </form>
      </div>
    </div>
  )
}
