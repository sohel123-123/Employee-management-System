import React,{useState} from 'react'

const CreateTask = () => {
    const [title, setTitle] = useState('')
    const [date, setDate] = useState('')
    const [assign, setAssign] = useState('')
    const [category, setCategory] = useState('')
    const [description, setDescription] = useState('')

    const [newTask, setNewTask] = useState({})
    function HandleSubmit(e) {
        e.preventDefault()

        setNewTask({
            title,description,date,category,assign,active:true,newTask:true,complete:false,failed:false
        })

        const authData = JSON.parse(localStorage.getItem('employee'));

        authData.forEach(elem => {
            if (elem.firstname == assign) {
                return elem.tasks.push(newTask)
            }
        });
console.log(authData)
        // setTitle('')
        // setDate('')
        // setAssign('')
        // setCategory('')
        // setDescription('')
    }
  return (
       
            <div className='p-5 bg-black mt-7 rounded'>
                <form onSubmit={(e)=>HandleSubmit(e)} className='flex flex-wrap w-full  items-start justify-between'>
                    <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input 
                        value={title}
                        onChange={(e)=>setTitle(e.target.value)}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='Make a UI design' />
                    </div>
                      <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                        <input 
                        value={date}
                        onChange={(e)=>setDate(e.target.value)}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4 text-white' type="date" />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                        <input 
                        value={assign}
                        onChange={(e)=>setAssign(e.target.value)}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='employee name' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                        <input 
                        value={category}
                        onChange={(e)=>setCategory(e.target.value)}
                        className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' type="text" placeholder='design, dev,etc' />
                    </div>

                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                        <textarea 
                         value={description}
                        onChange={(e)=>setDescription(e.target.value)}
                        className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400' name="" id="" cols="30" rows="10"></textarea>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Password</button>
                    </div>
                  
                </form>
            </div>
      
  )
}

export default CreateTask
