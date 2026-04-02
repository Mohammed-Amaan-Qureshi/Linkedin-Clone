import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import { userDataContext } from "../context/UserContext";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { IoPencilOutline } from "react-icons/io5";
import EditProfile from "../components/EditProfile";
import Post from "../components/Post";
import ConnectionButton from "../components/ConnectionButton";
import { RxCross2 } from "react-icons/rx";

function Profile() {
  const { userData, postData, profileData } = useContext(userDataContext);
  const { serverUrl } = useContext(authDataContext);
  const [userPosts, setUserPosts] = useState([]);

  const [openProfile, setOpenProfile] = useState(false);
  const [openCover, setOpenCover] = useState(false);

  const [edit, setEdit] = useState(false);

  useEffect(() => {
    setUserPosts(
      postData.filter((post) => post.author._id === profileData._id)
    );
  }, []);

  return (
    <div className="w-screen min-h-screen bg-amber-50 flex flex-col items-center-safe gap-4">
      <Nav />
      {/* {console.log(profileData)} */}

      {edit && <EditProfile setEdit={setEdit} />}

      <div className=" lg:w-[50%] w-[90%] h-full mt-25 relative flex flex-col justify-center items-center ">
        {/* Cover img */}
        <div className="w-full h-auto bg-white rounded-lg overflow-hidden">
          <div
             onClick={() => setOpenCover(true)}
            className="w-full h-65 bg-gray-800 flex justify-center items-center border-0 overflow-hidden">
            <img src={profileData?.coverImage} alt="" className="object-cover" />
          </div>
          <div className="w-full bg-white p-4 shadow-2xl rounded-lg">
            {/* Profile img */}
            <div 
              onClick={() => setOpenProfile(true)}
              className="lg:w-40 lg:h-40 w-35 h-35 absolute lg:top-[43%] top-[45%] lg:left-[40%] left-[35%] flex justify-items-center overflow-hidden rounded-full border-2 border-white">
              <img
                src={profileData?.profileImage}
                alt=""
                className=" object-cover"
              />
            </div>
            {/* User Info */}
            <h1 className="font-semibold text-lg">
              {profileData?.firstName + " " + profileData?.lastName}
            </h1>
            <p className="text-blue-400">{profileData?.headLine}</p>
            <p className="text-sm">{profileData?.location}</p>
            <p className="text-sm">Connentions: {profileData?.connection?.length}</p>
            {/* <p className="text-sm">{profileData.connection.length + " connections"}</p> */}
            {profileData?._id === userData?._id && (
              <button
                className="w-full h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
                onClick={() => setEdit((prev) => !prev)}
              >
                Edit Profile <IoPencilOutline />
              </button>
            )}

            {/* Connection button */}
            {profileData?._id !== userData?._id && (
              <ConnectionButton userId={profileData?._id} />
            )}
          </div>
        </div>
      </div>

      {/* Skill div */}
      {
      profileData?.skill?.length >= 1 && (
        <div className=" lg:w-[50%] w-[90%] h-auto mt-10 bg-white p-4 rounded-lg">
        <h1 className="font-bold text-xl">Skill:</h1>
        {profileData?.skill?.map((skill, index) => (
          <p key={index}>{skill}</p>
        ))}{
        profileData?._id === userData?._id &&
        <button
        className="w-full h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
        onClick={() => setEdit((prev) => !prev)}
        >
        Add Skill <IoPencilOutline />
        </button>}
        </div>
      )
    }

      {/* Education  */}
      {
      profileData?.education?.length >= 1 && (
        <div className=" lg:w-[50%] w-[90%] h-auto mt-10 bg-white p-4 rounded-lg">
        <h1 className="font-bold text-xl">Education:</h1>
        {profileData?.education?.map((edu, index) => {
          return (
            <div key={index}>
                <p>College: {edu.college}</p>
                <p>Degree: {edu.degree}</p>
                <p>Field of Study: {edu.fieldOfStudy}</p>
              </div>
            );
          })}
          {
        profileData._id === userData._id &&
          <button
          className="w-full h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
          onClick={() => setEdit((prev) => !prev)}
          >
          Add Education <IoPencilOutline />
          </button>}
          </div>
        )
      }

      {/* Experience div */}
      {
      profileData?.experience?.length >= 1 && (
        <div className=" lg:w-[50%] w-[90%] h-auto mt-10 bg-white p-4 rounded-lg">
          <h1 className="font-bold text-xl">Experience:</h1>
          {profileData?.experience?.map((exp, index) => {
            return (
              <div key={index}>
                <p>College: {exp.tital}</p>
                <p>Degree: {epx.company}</p>
                <p>Field of Study: {exp.description}</p>
              </div>
            );
          })}
          {
        profileData?._id === userData?._id &&
          <button
            className="w-full h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
            onClick={() => setEdit((prev) => !prev)}
          >
            Add Education <IoPencilOutline />
          </button>
}
        </div>
      )}

      {/* Posts Div */}
      <div className=" lg:w-[50%] w-[90%] min-h-full mt-5 flex flex-col justify-center items-center rounded-lg">
        {/* first div */}
        <div className="bg-white lg:w-[86%] w-full h-20 flex justify-center items-center shadow-2xl rounded-lg">
          <h1 className="font-bold text-lg">Post ({userPosts?.length})</h1>
        </div>

        {userPosts && (
          <div className="lg:w-[90%] w-full h-full p-4 flex flex-col items-center justify-center gap-4 relative">
            {userPosts?.map((post, index) => {
              // console.log(post)
              return (
                <Post
                  key={index}
                  id={post._id}
                  author={post.author}
                  name={post.author.firstName + " " + post.author.lastName}
                  headLine={post.author.headLine}
                  profileImage={post.author.profileImage}
                  image={post.image}
                  description={post.description || ""}
                  creadtedAt={post.createdAt}
                  like={post.like}
                  comment={post.comment}
                />
              );
            })}
          </div>
        )}
      </div>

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
          <div className="max-w-full w-150  z-40">
            <img src={profileData?.profileImage} alt="Profile Image" />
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
          <div className="max-w-full w-150 z-40">
            <img src={profileData?.coverImage} alt="Profile Image" />
          </div>
        </div>
      )}
    </div>
  );
}

export default Profile;
