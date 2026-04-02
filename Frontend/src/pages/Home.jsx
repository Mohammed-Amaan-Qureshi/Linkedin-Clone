import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import profileImg from "../assets/profileImg.jpg";
import { FaPlus } from "react-icons/fa";
import { FiCamera } from "react-icons/fi";
import { userDataContext } from "../context/UserContext";
import { IoPencilOutline } from "react-icons/io5";
import EditProfile from "../components/EditProfile";
import { RxCross2 } from "react-icons/rx";
import CreatePost from "../components/CreatePost";
import Post from "../components/Post";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import SuggestedUser from "../components/SuggestedUser";

function Home() {
  const { userData, setUserData, postData, loading } =
    useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);
  const dp = profileImg;


  const [edit, setEdit] = useState(false);
  const [openProfile, setOpenProfile] = useState(false);
  const [openCover, setOpenCover] = useState(false);
  const [suggestedUsers, setSuggestedUsers] = useState([]);

  const handleSuggestedUsers = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/suggested-users`, {
        withCredentials: true,
      });
      // console.log(result.data)
      setSuggestedUsers(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (!serverUrl || !userData?._id) return;
    handleSuggestedUsers();
  }, [serverUrl, userData?.connection, userData]);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="w-full min-h-screen bg-amber-50">
      {edit && <EditProfile setEdit={setEdit} />}

      <Nav />
      <div className="pt-25 p-2 gap-4 flex flex-col justify-around w-full lg:flex-row items-start ">
        {/* Profile Open */}
        {openProfile && (
          <div className="w-full h-full fixed top-0 z-30 flex justify-center items-center">
            <div
              onClick={() => setOpenProfile(false)}
              className="w-full h-full absolute bg-black opacity-[0.5]"
            ></div>
            <div className="absolute right-4 top-4 text-xl font-bold cursor-pointer">
              <RxCross2 onClick={() => setOpenProfile(false)} />
            </div>
            {/* <div className=" lg:w-[70%] xl:w-[70%] md:w-[95%] sm:w-[95%] h-auto z-40"> */}
            <div className="w-100  z-40">
              <img src={userData?.profileImage} alt="Profile Image" />
            </div>
          </div>
        )}

        {/* Cover Open */}
        {openCover && (
          <div className="w-full h-full fixed top-0 z-30 flex justify-center items-center">
            <div
              onClick={() => setOpenCover(false)}
              className="w-full h-full absolute bg-black opacity-[0.5]"
            ></div>
            <div className="absolute right-4 top-4 text-xl font-bold cursor-pointer">
              <RxCross2 onClick={() => setOpenCover(false)} />
            </div>
            {/* <div className="lg:w-[70%] xl:w-[70%] md:w-[95%] sm:w-[95%] h-auto z-40"> */}
            <div className="w-100 z-40">
              <img src={userData?.coverImage} alt="Profile Image" />
            </div>
          </div>
        )}

        {/* First Div */}
        <div className="lg:w-[25%] w-full  h-auto bg-white shadow-2xl rounded-2xl p-4 relative z-10 ">
          <div
            onClick={() => setOpenCover(true)}
            className="max-w-full h-40 bg-gray-500 rounded flex items-center justify-center overflow-hidden"
          >
            <img
              src={userData?.coverImage}
              alt="Cover Image"
              className="object-cover"
            />
          </div>

          <div className="absolute text-xl top-7.5 right-[30px] cursor-pointer">
            <FiCamera />
          </div>

          <div
            onClick={() => {
              setOpenProfile(true);
            }}
            className="h-17.5 w-17.5 flex justify-center items-center rounded-full overflow-hidden absolute top-[95px] left-10 z-10"
          >
            <img
              src={userData?.profileImage}
              alt="Profile Image"
              className="object-cover"
            />
          </div>
          <div className="w-5 h-5 absolute top-36.25 left-23 flex items-center justify-center bg-blue-400 rounded-full z-20 cursor-pointer text-white">
            <FaPlus />
          </div>

          <div className="font-bold text-lg m-2">
            <h1>
              {userData?.firstName} {userData?.lastName}
            </h1>
            <h1 className="text-blue-500">{userData?.headLine || ""}</h1>
            <h1 className="text-gray-600 font-normal text-[16px]">
              {userData?.location}
            </h1>
           <h1 className="text-gray-600 font-normal text-[16px]">
              { userData.skill && userData?.skill + ", "}
            </h1>

            <button
              className="w-full h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
              onClick={() => setEdit((prev) => !prev)}
            >
              Edit Profile <IoPencilOutline />
            </button>
          </div>
        </div>

        {/* Second Div */}
        <div className="lg:w-[50%] w-full h-full px-4 flex flex-col items-center justify-center gap-4 relative">
          <CreatePost userData={userData} />
          {/* { console.table(postData) } */}
          {postData.map((post) => {
            // console.log(post)
            return (
              <Post
                key={post._id}
                id={post._id}
                author={post.author}
                name={post.author.firstName + " " + post.author.lastName}
                userName={post.author.userName}
                headLine={post.author.headLine}
                profileImage={post.author.profileImage}
                image={post.image}
                description={post.description || ""}
                createdAt={post.createdAt}
                like={post.like}
                comment={post.comment}
              />
            );
          })}
          {/* <div>
            { postData.map((post,index)=>{
            console.log(index)
          }) }
          </div> */}
        </div>

        {/* Third Div */}
        <div className="lg:w-[25%] w-full h-85 bg-white shadow-2xl rounded-2xl p-4 hidden lg:flex flex-col justify-items-center">
          <SuggestedUser users={suggestedUsers} />
        </div>
      </div>
    </div>
  );
}

export default Home;
