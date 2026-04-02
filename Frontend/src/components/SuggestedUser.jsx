import React, { useContext } from "react";
import { userDataContext } from "../context/UserContext";
import profileImg from "../assets/profileImg.jpg";

function SuggestedUser({ users }) {
  const { handleGetProfile } = useContext(userDataContext);

  return (
    <div className="w-full h-full overflow-auto">
      <h1>Suggested Users</h1>
      {users.map((data, index) => {
        return (
          <div
            key={index}
            onClick={()=> handleGetProfile(data.userName)}
            className="flex justify-items-center gap-4 p-4 shadow-2xs cursor-pointer"
          >
            <div className="w-14 h-14 flex justify-items-center rounded-full overflow-hidden">
              <img
                src={data.profileImage}
                alt=""
                className="object-cover"
              />
            </div>
            <div>
              <h1>{data.firstName + " " + data.lastName}</h1>
              <p>{data.headLine}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default SuggestedUser;
