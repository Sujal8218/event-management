import React, { useState } from 'react'


const Login = ({onLogin}) => {

const [email, setEmail]=useState('')
  const [password, setPassword]=useState('')


  const submitHandler=(e)=>{
    e.preventDefault()
    onLogin(email,password)

    console.log(email)
    console.log(password)
    setEmail('')
    setPassword('')

  }


  return (
    <div className='bg-[#0f0f0f] overflow-hidden min-h-screen p-10'>
     <div className='text-center m-4' >
         <div className='flex justify-center gap-1 mb-2 ' >
        <span className='w-2 h-2 bg-yellow-400 rounded-full' ></span>
        <span className='w-2 h-2 bg-green-400 rounded-full' ></span>
        <span className='w-2 h-2 bg-blue-400 rounded-full' ></span>
      </div>
      <h1 className="text-white text-3xl tracking-widest font-semibold">
      INFINITE
     </h1>
    
    <p className="text-gray-400 text-lg tracking-wider">
      LOCUS
    </p>
    <p className="text-gray-300 italic text-md mt-2">
      Unlocking possibilities
    </p>
     </div>
     <div className='flex items-center justify-center h-[80vh]' >
        <form 
        onSubmit={(e)=>{
            submitHandler(e)
        }}
        className='bg-[#0f0f0f] p-8 rounded-xl shadow-lg border border-gray-700 ' >
            <h2 className='text-white text-center mb-6 text-xl' >Login</h2>
            <input value={email}
                onChange={(e)=>{
                    setEmail(e.target.value)
                }}
             className='w-full p-3 mb-4 rounded bg-transparent text-white border border-gray-400 focus:outline-none'
             type="email" 
             placeholder='Email' />

      <input value={password}
            onChange={(e)=>{
               setPassword( e.target.value)
            }}
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-5 rounded bg-transparent text-white border border-gray-500 focus:outline-none"
      />

       <button 
       className="w-full bg-emerald-600 hover:bg-emerald-700 cursor-pointer active:scale-95 text-white py-3 rounded">
        Submit
      </button>

        </form>
     </div>
    </div>
  )
}

export default Login
