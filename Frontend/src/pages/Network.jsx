import React, { useContext, useEffect, useState } from "react";
import Nav from "../components/Nav";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { RxCheckCircled } from "react-icons/rx";
import { RxCrossCircled } from "react-icons/rx";

function Network() {
  const { serverUrl } = useContext(authDataContext);
  const [connection, setConnection] = useState([]);

  const handleRequests = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/connection/requests`, {
        withCredentials: true,
      });
      // console.log(result.data);
      setConnection(result.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleAcceptRequest = async (reqId) => {
    try {
      const result = await axios.put(
        `${serverUrl}/api/connection/accept/${reqId}`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log(result.data);
      setConnection(connection.filter((con)=> con._id !== reqId))
    } catch (error) {
      console.log(error);
    }
  };

  const handleRejectRequest = async (reqId) => {
    try {
      const result = await axios.put(
        `${serverUrl}/api/connection/reject/${reqId}`,
        {},
        {
          withCredentials: true,
        }
      );
      console.log(result.data);
      setConnection(connection.filter((con)=> con._id !== reqId))
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    handleRequests();
  }, []);

  return (
    <div className="w-screen min-h-screen bg-amber-50 flex justify-center">
      <Nav />

      <div className="w-full h-full flex flex-col items-center-safe justify-center">
        {/* Invitation div */}
        <div className="bg-white w-[90%] h-20 mt-30 flex justify-center items-center shadow-2xl rounded-lg">
          <h1 className="font-bold text-lg">Invitations {connection.length}</h1>
        </div>
        {/* request div */}
        {connection.length >= 1 && (
          <div className="lg:w-[50%] w-[80%] min-h-20 mt-30 flex flex-col justify-center items-center gap-4">
            {connection.map((req, index) => {
              return (
                <div
                  key={index}
                  className="bg-white w-full h-full p-4 flex items-center justify-between shadow-2xl rounded-xl"
                >
                  <div className="flex justify-between items-center gap-4">
                    <img
                      src={req?.sender?.profileImage}
                      alt="Profile Image"
                      className="h-18 w-18 rounded-full"
                    />

                    <div>
                      <h1>
                        {req?.sender?.firstName + " " + req?.sender?.lastName}
                      </h1>
                    </div>
                  </div>

                  <div className="flex justify-items-center text-3xl gap-4">
                    <RxCheckCircled
                      className="w-10 h-10 font-bold rounded-full text-blue-400 hover:text-white hover:bg-blue-400 "
                      onClick={() => handleAcceptRequest(req._id)}
                    />
                    <RxCrossCircled
                      className="w-10 h-10 font-bold rounded-full text-red-400 hover:text-white hover:bg-red-400 "
                      onClick={() => handleRejectRequest(req._id)}
                    />
                  </div>
                </div>
              );
            })}
            {/* {console.log(connection)} */}
          </div>
        )}
      </div>
    </div>
  );
}

export default Network;
