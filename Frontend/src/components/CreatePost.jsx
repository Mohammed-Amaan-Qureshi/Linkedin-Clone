import React, { useContext, useRef, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import { BiImage } from "react-icons/bi";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";


function CreatePost({ userData }) {
  const [openPost, setOpenPost] = useState(false);
  const [description, setDescription] = useState("");
  const [backendImage, setBackendImage] = useState("");
  const [frontendImage, setFrontendImage] = useState("");
  const image = useRef(null)
  const [creatingPost, setCreatingPost] = useState(false)

  const {serverUrl} = useContext(authDataContext)

  const handleImage = (e)=>{
      const file = e.target.files[0]
      setBackendImage(file)
      setFrontendImage(URL.createObjectURL(file))
  }

  const handleUploadPost = async ()=>{

    try {
      const formData = new FormData()
      formData.append("description",description)

      if(backendImage){
        formData.append("image",backendImage)
      }

      const result = await axios.post(serverUrl+"/api/post/create",formData,{withCredentials:true})
      setCreatingPost(false)
      setOpenPost(false)
      console.log(result.data)

    } catch (error) {
        console.log(error)
    }
  }

  return (
    <div className="w-full h-25 p-4 bg-white shadow-2xl rounded-2xl flex items-center justify-evenly">
      {/* open post */}
      {openPost && (
        <div className="w-full h-full fixed top-0 z-30 flex justify-center items-center">
          <div
            onClick={() => setOpenPost(false)}
            className="w-full h-full absolute bg-black opacity-[0.5]"
          ></div>

          <div className="h-[70%] w-[70%] xl:max-w-[40%] lg:max-w-[40%] p-4 relative  bg-white rounded-2xl z-20 ">
            {/* Cross */}
            <div className="absolute right-4 top-4 text-xl font-bold cursor-pointer">
              <RxCross2 onClick={() => setOpenPost(false)} />
            </div>

            {/* First div */}
            <div className="h-[20%] flex items-center gap-4">
              <div className="h-17.5 w-17.5 rounded-full overflow-hidden">
                <img
                  src={userData.profileImage}
                  alt="Profile Image"
                  className="w-auto h-full flex items-center justify-center cursor-pointer"
                />
              </div>

              <h1 className="font-semibold text-lg">
                {userData.firstName} {userData.lastName}
              </h1>
            </div>

            {/* second div */}
            {/* <div className={`${frontendImage? "h-[30%]" : "h-[50%]" } w-full p-4`}> */}
            <div className={`h-[55%] w-full p-4 flex flex-col justify-center items-center gap-1 `}>
                <textarea
                 value={description}
                 onChange={(e)=>{setDescription(e.target.value)}}
                 className={` ${frontendImage? "h-[30%]" : "h-full"} w-full outline-none text-lg text-gray-500 resize-none`} placeholder="what do you want to talk about ?"></textarea>

                 {frontendImage && 
                 <img src={frontendImage} alt="Post Image" className=" lg:h-[70%] min-h-[70%] rounded-lg z-50" />
                 }
            </div>

            {/* Third div */}
             <div className="h-[25%]">
              <div
               onClick={()=> image.current.click()}
               className="text-3xl p-2 text-gray-700 cursor-pointer  z-10">
                <BiImage />
              </div>
              {/* Hidden input for image */}
              <input type="file" ref={image} onChange={handleImage} hidden />

              <div className="w-full h-0.5 bg-gray-500 "></div>

              <div className="flex justify-end">
                  <button 
                  disabled={creatingPost}
                   onClick={()=> {
                    setCreatingPost(true)
                    handleUploadPost()
                  }}
                   className="w-20 h-10 m-2 flex justify-center items-center rounded-full bg-blue-500 text-white hover:text-blue-500 hover:bg-black transition-all ease-in-out font-semiboldcursor-pointer">
                    {creatingPost? "Posting..." :"Post" }</button>
              </div>
            </div>

          </div>
        </div>
      )}

      <div className="h-17.5 w-17.5 rounded-full overflow-hidden">
        <img
          src={userData.profileImage}
          alt="Profile Image"
          className="w-auto h-full flex items-center justify-center cursor-pointer"
        />
      </div>

      <button
        onClick={() => setOpenPost(true)}
        className="h-[90%] w-[70%] border rounded-full cursor-pointer ease-in-out* transition-all hover:bg-gray-300"
      >
        Start a post...
      </button>
    </div>
  );
}

export default CreatePost;
