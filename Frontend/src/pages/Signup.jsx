import React, { useContext, useState } from 'react'
import Logo from '../assets/Logo.png'
import { useNavigate } from 'react-router-dom'
import { authDataContext } from '../context/AuthContext.jsx'
import axios from 'axios'
import { userDataContext } from '../context/UserContext.jsx'

function Signup() {

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [userName, setUserName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [error, setError] = useState('')

    const navigate = useNavigate()

    const {serverUrl} = useContext(authDataContext)
    const {userData, setUserData} = useContext(userDataContext)

    const handleSignup = async (e)=>{

        e.preventDefault()

        try {
            const result = await axios.post(serverUrl+"/api/auth/signup",{
                firstName,
                lastName,
                userName,
                email,
                password
            },{withCredentials: true})

            setFirstName('')
            setLastName('')
            setUserName('')
            setEmail('')
            setPassword('')

            console.log(result)

            setUserData(result.data)

            navigate('/')
        } catch (error) {
            console.log(error)
            setError(error.response.data.message)
            console.log("Error while sending data to backend!!"+error)
        }
    }

  return (
    <div className='w-full h-screen bg-white '>

        <div className='p-[10px] w-[150px] lg:w-[200px]'>
            <img src={Logo} alt="Logo" />
        </div>

        <div className='flex justify-center'>
            <form action="" className='w-[90%] max-w-[400px] h-[550px] shadow-2xl bg-gray-100 rounded-lg ' onSubmit={handleSignup}>

                <h1 className="m-8 text-black font-bold text-2xl ">Sign Up</h1>

                <div className='m-8 flex flex-col justify-center items-center'>
                <input type="text" placeholder='First Name' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={firstName} onChange={(e)=>{
                    setFirstName(e.target.value)
                }}/>
                <input type="text" placeholder='Last Name' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={lastName} onChange={(e)=>{
                    setLastName(e.target.value)
                }}/>
                <input type="text" placeholder='User Name' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={userName} onChange={(e)=>{
                    setUserName(e.target.value)
                }}/>
                <input type="email" placeholder='Email' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={email} onChange={(e)=>{
                    setEmail(e.target.value)
                }}/>
                <input type="password" placeholder='Password' required className='w-[90%] max-w-[400px] font-semibold bg-gray-200 p-1 border-1 rounded  m-2' value={password} onChange={(e)=>{
                    setPassword(e.target.value)
                }}/>

                {error && <p className='text-red-500'>{"-> "+error}</p>}

                <button className='w-[150px] px-2 py-1 rounded-full bg-blue-500 text-white hover:text-blue-500 hover:bg-black transition-all ease-in-out font-bold text-xl cursor-pointer'>Sign Up</button>

                <p onClick={()=>{
                    navigate("/login")
                }}>Already have an account? <span className='text-blue-500 font-semibold cursor-pointer underline'>Log In</span></p>

                </div>

            </form>
        </div>

    </div>
  )
}

export default Signup
