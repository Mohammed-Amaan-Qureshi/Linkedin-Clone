import React, { useContext, useEffect, useRef, useState } from "react";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

function ConnectionButton({ userId }) {

  const {serverUrl} = useContext(authDataContext)
  const {userData ,socket} = useContext(userDataContext)
  const [status, setStatus] = useState("")


  const navigate = useNavigate()

  const handleSendConnection = async ()=>{
    try {
      const result = await axios.post(`${serverUrl}/api/connection/send/${userId}`,{},{withCredentials:true})
      console.log(result.data)
      setStatus("pending");
    } catch (error) {
      console.log(error)
    }
  }

  const handleRemoveConnection = async ()=>{
    try {
      const result = await axios.delete(`${serverUrl}/api/connection/remove/${userId}`,{withCredentials:true})
      console.log(result.data)
      setStatus("connect");
    } catch (error) {
      console.log(error)
    }
  }

  const handleGetConnection = async ()=>{
    try {
      const result = await axios.get(
          `${serverUrl}/api/connection/get-status/${userId}`,
          { withCredentials: true }
        );
      // console.log(result.data)
      setStatus(result.data.status)
    } catch (error) {
      console.log(error)
    }
  }

  const getButtonText = () => {
  switch (status) {
    case "disconnect":
      return "Disconnect";
    case "pending":
      return "Pending";
    case "received":
      return "Accept Request";
    case "connect":
      return "Connect";
    default:
      return "Connect";
  }
};

  useEffect(()=>{
    if(!socket || !userData?._id) return;

    socket.emit("register",userData._id)
    handleGetConnection()

    socket.on("statusUpdate", ({updatedUserId, newStatus})=>{
      if(updatedUserId === userId)
      setStatus(newStatus)
    })

    return ()=>socket.off("statusUpdate")
  },[socket, userData?._id, userId])

  const handleClick = async ()=>{
    if(status == 'disconnect'){
      await handleRemoveConnection()
    }else if(status == "received"){
      navigate('/network')
    }else{
      await handleSendConnection()
    }
  }

  return (
    <div>
      <button
        className="w-full h-10 p-4 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
        onClick={()=> handleClick()}
        disabled={status === "pending"}
      >
        {getButtonText()}
        
      </button>
    </div>
  );
}

export default ConnectionButton;
