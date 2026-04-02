import React, { useContext, useEffect, useState } from "react";
import miniLogo from "../assets/miniLogo.png";
import { FaSearch } from "react-icons/fa";
import { IoMdHome } from "react-icons/io";
import { HiUsers } from "react-icons/hi";
import { FaBell } from "react-icons/fa";
import profileImg from "../assets/profileImg.jpg";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import { RxCross2 } from "react-icons/rx";

function Nav() {
  const { serverUrl } = useContext(authDataContext);
  const { setUserData, userData, handleGetProfile, notifications, networks } = useContext(userDataContext);
  const [searchInput, setSearchInput] = useState("")
  const [searchData, setSearchData] = useState("")
  const [activeSearch, setActiveSearch] = useState(false)
  const navigate = useNavigate();

  const [showPopUp, setShowPopUp] = useState(false);

  const handleSignOut = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/auth/logout", {
        withCredentials: true,
      });
      setUserData(null);
      console.log(result);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = async ()=>{
    try {
      const result = await axios.get(`${serverUrl}/api/user/search?query=${searchInput}`,{withCredentials:true})
      setSearchData(result.data)
      // console.table(result.data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    if(searchInput){
      handleSearch()
    }
  },[searchInput])

  return (
    <div className="w-screen max-h-20 h-20 bg-white fixed top-0 shadow-lg flex items-center justify-between z-30">
      <div className="lg:flex items-center justify-evenly gap-8 w-1/2 md:w-[40%] sm:w-[80%] gap-[2%] flex">
        <img
          src={miniLogo}
          alt="Linked In"
          className="w-10 m-2"
          onClick={() => navigate("/")}
        />
        <form
          className="flex items-center px-4 bg-gray-200  rounded sm:w-fit"
        >
          <FaSearch />
          <input
            type="text"
            placeholder="Search"
            value={searchInput}
            onChange={(e)=>{
              setSearchInput(e.target.value)
                setActiveSearch(true)
            }}
            // onChange={()=>{
            //   setActiveSearch(true)
            // }}
            className="h-10 pl-4 w-[80%] outline-none "
          />
        </form>
      </div>
      {/* serach suggestion div */}
      { activeSearch && searchData && 
      <div
      className="h-auto lg:w-[30%] sm:w-[50%] w-[100%] absolute top-[100%] lg:left-[10%] sm:left-[5%] md:left-[5%] bg-white">
        { searchData.map((data,index)=>{
          return <div key={index} onClick={()=>{
            handleGetProfile(data.userName)
          }} className="w-full h-15 items-center flex gap-4 hover:bg-gray-200 shadow-lg">
              <div className="w-12 h-12 ml-4 flex justify-items-center rounded-full overflow-hidden">
                <img src={data.profileImage} alt="" className="object-cover" />
              </div>
              <div>
                <h1>{data.firstName+" "+data.lastName}</h1>
                <p>{data.headLine}</p>
              </div>
          </div>
        }) }
      </div>
        }

      <div 
        onClick={()=>{
          setActiveSearch(false)
        }}
       className="relative lg:w-1/2 flex items-center justify-center gap-3 sm:gap-6 w-[20%]">
        {showPopUp && (
          /* profile div */
          <div className="bg-white p-4 w-[300px] h-[300px] shadow-2xl absolute top-[80px] lg:right-30 right-[50%]  rounded-xl transition-all ease-in-out">
            <RxCross2
              className="absolute right-4 top-4 text-xl font-bold"
              onClick={() => {
                setShowPopUp((prev) => !prev);
              }}
            />

            <div className="w-full flex flex-col items-center rounded-full">
              <div className="w-20 h-20 flex justify-center items-center overflow-hidden rounded-full cursor-pointer">
              <img
                src={userData.profileImage}
                alt="Profile Photo"
                />
              </div>
              <h1 className="font-bold text-lg m-1">Amaan</h1>
              <button
                onClick={() => handleGetProfile(userData.userName)}
                className="w-full h-10 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
              >
                View Profile
              </button>
            </div>
            <div className="bg-gray-600 h-0.5 my-4 rounded-full"></div>

            <div>
              <div className="my-4 flex justify-center gap-4">
                <HiUsers className="text-2xl cursor-pointer" />
                <p className="text-m font-semibold cursor-pointer">
                  My Networks
                </p>
              </div>

              <button
                className="w-full h-10 text-red-500 border-red-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-red-500 hover:text-black ease-in-out transition-all"
                onClick={() => {
                  handleSignOut();
                }}
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        <div
          onClick={() => navigate("/")}
          className=" lg:flex flex-col items-center hidden cursor-pointer hover:scale-110"
        >
          <IoMdHome className="text-2xl" />
          <p className="text-sm">Home</p>
        </div>
        <div
          className="relative lg:flex flex-col items-center hidden cursor-pointer hover:scale-110"
          onClick={() => {
            navigate("/network");
          }}
        >
          <HiUsers className="text-2xl" />
          <p className="text-sm">My Networks</p>

          { networks > 0 && <div className=" absolute -top-2 left-3 w-5 h-5 rounded-full bg-red-500 text-white flex justify-center items-center">
              {networks}
            </div>}
        </div>
        <div 
          onClick={()=> navigate("/notification")}
        className="relative lg:flex flex-col items-center hidden cursor-pointer hover:scale-110">
          <FaBell className="text-2xl" />
          <p className="text-sm">Notifications</p>
          { notifications > 0 && <div className=" absolute -top-2 left-3 w-5 h-5 rounded-full bg-red-500 text-white flex justify-center items-center">
              {notifications}
            </div>}
        </div>
        <div
          className="w-15 h-15 flex items-center rounded-full overflow-hidden  cursor-pointer hover:scale-110"
          onClick={() => {
            setShowPopUp((prev) => !prev);
          }}
        >
          <img src={userData.profileImage} alt="Profile Photo" />
          {/* <p className="text-sm">Me</p> */}
        </div>
      </div>
    </div>
  );
}

export default Nav;
