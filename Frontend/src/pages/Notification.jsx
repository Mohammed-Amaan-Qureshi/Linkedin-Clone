import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import { authDataContext } from "../context/AuthContext";
import axios from "axios";
import { RxCross2 } from "react-icons/rx";

function Notification() {
  const [notifications, setNotifications] = useState([]);
  const { serverUrl } = useContext(authDataContext);

  const handleNotifications = async () => {
    try {
      const result = await axios.get(serverUrl + "/api/notification/get", {
        withCredentials: true,
      });
      console.log(result.data);
      setNotifications(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleNotificationMessage = (type) => {
    try {
      if (type === "like") {
        return "has liked your post.";
      } else if (type === "comment") {
        return "has commented on your post.";
      } else {
        return "has accept your connection request.";
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteNotification = async (id) => {
    try {
      await axios.delete(`${serverUrl}/api/notification/delete-one/${id}`, {
        withCredentials: true,
      });
      await handleNotifications();
    } catch (error) {
      console.log(error);
    }
  };

  const handleClearAllNotifications = async ()=>{
    try {
      await axios.delete(serverUrl+"/api/notification/delete-all",{withCredentials: true})
      await handleNotifications()
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    handleNotifications();
  }, []);

  return (
    <div className="min-w-screen min-h-screen bg-amber-50 flex justify-center">
      <Nav />
      <div className="w-full h-full px-4 flex flex-col items-center-safe justify-center">
        {/* Notification div */}
        <div className="bg-white w-[90%] h-20 mt-30 flex justify-center items-center gap-4 shadow-2xl rounded-lg">
          <h1 className="font-bold text-lg">
            Notification {notifications.length}
          </h1>
          { notifications.length >=1 && 
            <button 
              onClick={()=>{
                handleClearAllNotifications()
              }}
              className="w-20 h-10 text-red-500 border-red-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-red-500 hover:text-black ease-in-out transition-all">Clear All</button>
          }
        </div>
        <div className="lg:w-[70%] h-auto w-full mt-10 flex flex-col justify-center items-center gap-4 rounded-lg">
          {notifications.map((notification, index) => {
            return (
              <div
                key={index}
                className="bg-white w-full h-full p-4 flex items-center justify-between rounded-2xl"
              >
                <div className=" grid grid-cols-4 gap-4">
                  <div className="min-w-[16%] flex justify-center items-center">
                    <div className="h-18 w-18 flex justify-between items-center rounded-full overflow-hidden ">
                      <img
                        src={notification.sender.profileImage}
                        alt="Profile Image"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div>
                    <h1 className="min-w-[58%] flex justify-center items-center">
                      {notification.sender.firstName +
                        " " +
                        notification.sender.lastName +
                        " " +
                        handleNotificationMessage(notification.type)}
                    </h1>
                  </div>

                  <div className="min-w-[16%] flex justify-center items-center">
                    <div className="h-18 w-18 rounded-full flex justify-between items-center">
                      <img
                        src={notification.relatedPost?.image}
                        alt=""
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div
                    onClick={() => {
                      handleDeleteNotification(notification._id);
                    }}
                    className="min-w-[10%] flex justify-center items-center text-xl cursor-pointer"
                  >
                    <RxCross2 />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Notification;
