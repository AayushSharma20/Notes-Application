import React, { useState } from 'react'

const App = () => {
 const [Title, setTitle] = useState('')
 const [Detail, setDetail] = useState('')
 const [Task, setTask] = useState([

 ])
  const SubmitHandler = (e)=>{
   
    e.preventDefault()
    const copyTask = [...Task]
      
    
    copyTask.push({Title,Detail})
    setTask(copyTask)
    setTitle('')
    setDetail('')


  }
  
    const deletenote = (idx)=>{
       const copyTask = [...Task];

       copyTask.splice(idx,1)
       setTask(copyTask)
    }
  return (
    <div className='h-screen lg:flex bg-black text-white '>
     

      <form onSubmit={(e)=>{
          SubmitHandler(e)
        }} className='flex lg:w-1/2 p-10 flex-col  gap-4'>
        
         <h1 className='text-3xl font-bold'>Add Notes</h1>
          <input
          type="text"
          placeholder='Enter Notes Heading'
          className='px-5  py-2 border-2 outline-none rounded'
          value={Title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />
        <textarea
          type="text"
          placeholder='Write Details here'
          className='h-20 px-5 py-2'
          value={Detail}
          onChange={(e)=>{
            setDetail(e.target.value)
          }}
        />
        <button  className='bg-white text-black outline-none active:scale-95 rounded py-2 cursor-pointer '>Add Note</button>
        
      </form>
      <div className= 'lg:w-1/2 lg:border-l-2 p-10'>
      <h1 className='font-bold text-2xl'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-10 mt-5 h-full overflow-auto'>
         {Task.map(function(elem,idx){
          return <div className=" relative w-55 h-55 bg-cover bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] text-black py-9 px-4  rounded" key={idx}>
          
            <h3 className='leading-tight text-lg font-blo
             '>{elem.Title}</h3>
            <p className='mt-2 leading-tight text-xs font-medium text-gray-500 pb-20'>{elem.Detail}</p>
            <button onClick={()=>{
              deletenote(idx)
            }} className='w-full bg-red-600 text-white  rounded font-bold active:scale-95 text-xs py-1 cursor-pointer'>Delete</button>
          </div>
          })}
        </div>
      </div>
    </div>
    
  )  
}

export default App