import React, { useContext, useState } from 'react'
import Logo from '../assets/Logo.png'
import { useNavigate } from 'react-router-dom'
import { authDataContext } from '../context/AuthContext.jsx'
import axios from 'axios'
import { userDataContext } from '../context/UserContext.jsx'

function Login() {

  const navigate = useNavigate()
  const {serverUrl} = useContext(authDataContext)
  const {setUserData} = useContext(userDataContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [errMsg, setErrMsg] = useState('')

  const handleLogin = async (e)=>{

    e.preventDefault()
    try {

      const result = await axios.post(serverUrl+"/api/auth/login",{
        email,
        password
      },{withCredentials: true})

      console.log(result)
      setUserData(result.data)

      setEmail('')
      setPassword('')

      navigate("/")
      
    } catch (error) {
      console.log(error)
      console.log("Error while Login!")
      setErrMsg(error.response.data.message)
    }
  }

  return (
    <div className='w-full h-screen bg-white '>
    
            <div className='p-[10px] w-[150px] lg:w-[200px]'>
                <img src={Logo} alt="Logo" />
            </div>
    
            <div className='flex justify-center'>
                <form action="" className='w-[90%] max-w-[400px] h-[350px] shadow-2xl bg-gray-100 rounded-lg ' onSubmit={handleLogin}>
    
                    <h1 className="m-8 text-black font-bold text-2xl ">Login</h1>
    
                    <div className='m-8 flex flex-col justify-center items-center'>

                    <input type="email" placeholder='Email' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={email} onChange={(e)=>{
                    setEmail(e.target.value)
                    }}/>
                    <input type="password" placeholder='Password' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={password} onChange={(e)=>{
                        setPassword(e.target.value)
                    }}/>
    
                    {/* {errMsg && <p className='text-red-500'>{"-> "+errMsg}</p>} */}

                    {errMsg? <p className='text-red-500'>{"-> "+errMsg}</p> : ''}
    
                    <button className='w-[150px] px-2 py-1 rounded-full bg-blue-500 text-white hover:text-blue-500 hover:bg-black transition-all ease-in-out font-bold text-xl cursor-pointer'>Login</button>
    
                    <p onClick={()=>{
                        navigate("/signup")
                    }}>Doesn't have an account? <span className='text-blue-500 font-semibold cursor-pointer underline'>Sign Up</span></p>
    
                    </div>
    
                </form>
            </div>
    
        </div>
  )
}

export default Login
