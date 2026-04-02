import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { authDataContext } from "./AuthContext";
import { io } from "socket.io-client";

export const userDataContext = createContext(null);

function UserContext({ children }) {
  const { serverUrl } = useContext(authDataContext);
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [postData, setPostData] = useState([]);
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState(0)
  const [networks, setNetworks] = useState(0)

  const notification = async ()=>{
    try {
      const res = await axios.get(`${serverUrl}/api/notification/get`,{withCredentials: true})
      // console.log(res.data.length)
      setNotifications(res.data.length)
    } catch (error) {
      console.log(error)
    }
  }
  const network = async ()=>{
    try {
      const res = await axios.get(`${serverUrl}/api/connection/requests`,{withCredentials: true})
      // console.log(res.data.length)
      setNetworks(res.data.length)
    } catch (error) {
      console.log(error)
    }
  }
  // socket setup
  useEffect(() => {
    if (!serverUrl) return;

    const newSocket = io(serverUrl, {
      withCredentials: true,
    });

    setSocket(newSocket);
    network()
    notification()
    return () => newSocket.disconnect();
  }, [serverUrl]);

  // fetch posts
  const getPosts = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/post/getpost`, {
        withCredentials: true,
      });
      setPostData(res.data);
    } catch (error) {
      console.log("Get posts error:", error);
    }
  };

  // fetch current user
  const getCurrentUser = async () => {
    try {
      const res = await axios.get(`${serverUrl}/api/user/currentuser`, {
        withCredentials: true,
      });

      if (res.data) {
        setUserData(res.data);
      } else {
        setUserData(null);
      }
    } catch (error) {
      setUserData(null);
    } finally {
      setLoading(false);
    }
  };

  // get profile
  const handleGetProfile = async (userName) => {
    try {
      const res = await axios.get(`${serverUrl}/api/user/profile/${userName}`, {
        withCredentials: true,
      });
      setProfileData(res.data);
      navigate("/profile");
      return res.data;
    } catch (error) {
      console.log("Profile fetch error:", error);
    }
  };

  useEffect(() => {
    if (serverUrl) {
      getCurrentUser();
    }
  }, [serverUrl]);

  useEffect(() => {
    if (userData) {
      getPosts();
    }
  }, [userData]);

  const value = {
    userData,
    setUserData,
    postData,
    setPostData,
    profileData,
    setProfileData,
    loading,
    socket,
    getPosts,
    handleGetProfile,
    notifications,
    networks
  };

  return (
    <userDataContext.Provider value={value}>
      {children}
    </userDataContext.Provider>
  );
}

export default UserContext;
