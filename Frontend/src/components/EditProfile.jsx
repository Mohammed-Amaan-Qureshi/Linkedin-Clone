import React, { useContext, useState } from "react";
import { RxCross2 } from "react-icons/rx";
import profileImg from "../assets/profileImg.jpg";
import { FaPlus } from "react-icons/fa";
import { FiCamera } from "react-icons/fi";
import { userDataContext } from "../context/UserContext";
import { useRef } from "react";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";

function EditProfile({ setEdit }) {
  const { userData, setUserData } = useContext(userDataContext);

  const [firstName, setFirstName] = useState(userData.firstName || "");
  const [lastName, setLastName] = useState(userData.lastName || "");
  const [userName, setUserName] = useState(userData.userName || "");
  const [headLine, setHeadLine] = useState(userData.headLine || "");
  const [location, setLocation] = useState(userData.location || "");
  const [gender, setGender] = useState(userData.gender || "");
  const [skills, setSkills] = useState(userData.skill || []);
  const [newSkill, setNewSkill] = useState();
  const [education, setEducation] = useState(userData.education || []);
  const [newEducation, setNewEducation] = useState({
    college: "",
    degree: "",
    fieldOfStudy: "",
  });
  const [experience, setExperience] = useState(userData.experience || []);
  const [newExperience, setNewExperience] = useState({
    title: "",
    company: "",
    description: "",
  });

  const dp = profileImg;
  const [frontendProfileImage, setFrontendProfileImage] = useState(
    userData.profileImage || dp
  );
  const [backendProfileImage, setBackendProfileImage] = useState(null);
  const [frontendCoverImage, setFrontendCoverImage] = useState(
    userData.coverImage || dp
  );
  const [backendCoverImage, setBackendCoverImage] = useState(null);

  const profileImage = useRef();
  const coverImage = useRef();

  const [saving, setSaving] = useState(false);

  const handleProfileImage = (e) => {
    const file = e.target.files[0];
    setBackendProfileImage(file);
    setFrontendProfileImage(URL.createObjectURL(file));
  };
  const handleCoverImage = (e) => {
    const file = e.target.files[0];
    setBackendCoverImage(file);
    setFrontendCoverImage(URL.createObjectURL(file));
  };

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill]);
      // userData.skill.push(newSkill)
    }
    setNewSkill("");
  };

  const removeSkill = (skill) => {
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    }
  };

  const addEducation = () => {
    if (
      newEducation.college &&
      newEducation.degree &&
      newEducation.fieldOfStudy
    ) {
      setEducation([...education, newEducation]);
    }
    setNewEducation({
      college: "",
      degree: "",
      fieldOfStudy: "",
    });
  };

  const removeEducation = (edu) => {
    if (education.includes(edu)) {
      setEducation(education.filter((e) => e !== edu));
    }
  };

  const addExperience = () => {
    if (
      newExperience.title &&
      newExperience.company &&
      newExperience.description
    ) {
      setExperience([...experience, newExperience]);
    }
    setNewExperience({
      title: "",
      company: "",
      description: "",
    });
  };

  const removeExperience = (exp) => {
    if (experience.includes(exp)) {
      setExperience(experience.filter((ex) => ex !== exp));
    }
  };

  const { serverUrl } = useContext(authDataContext);

  const handleSaveProfile = async () => {

    setSaving(true)

    try {
      const formData = new FormData();
      formData.append("firstName", firstName);
      formData.append("lastName", lastName);
      formData.append("userName", userName);
      formData.append("headLine", headLine);
      formData.append("gender", gender.toLowerCase());
      formData.append("location", location);
      formData.append("skill", JSON.stringify(skills));
      formData.append("education", JSON.stringify(education));
      formData.append("experience", JSON.stringify(experience));

      if (backendProfileImage) {
        formData.append("profileImage", backendProfileImage);
      }

      if (backendCoverImage) {
        formData.append("coverImage", backendCoverImage);
      }

      const result = await axios.put(
        serverUrl + "/api/user/updateProfile",
        formData,
        { withCredentials: true }
      );

      console.log(result.data);

      setUserData(result.data);

      setEdit(false);
    } catch (error) {
      console.log("Error whilesaving updated data!!", error);
    }
  };

  return (
    <div 
    className="w-full h-full fixed top-0 z-30 flex justify-center items-center">
      <div 
       onClick={()=>{
        setEdit(false)
       }}
      className="w-full h-full absolute bg-black opacity-[0.5]"></div>


      <div className="w-[90%] max-w-125 h-150 mt-18 p-4 bg-white absolute shadow-2xl rounded-lg z-40 overflow-auto">
      {/* input images */}
      <input
        type="file"
        accept="image/*"
        hidden
        ref={profileImage}
        onChange={handleProfileImage}
      />
      <input
        type="file"
        accept="image/*"
        hidden
        ref={coverImage}
        onChange={handleCoverImage}
      />
        {/* Cross */}
        <div className="absolute right-4 top-4 text-xl font-bold cursor-pointer">
          <RxCross2 onClick={() => setEdit((prev) => !prev)} />
        </div>

        <div
          onClick={() => {
            coverImage.current.click();
          }}
          className="w-full h-1/4 mt-6 bg-gray-600 flex items-center justify-center overflow-hidden rounded-lg cursor-pointer"
        >
          <img
            src={frontendCoverImage}
            alt="Cover Image"
            className="obj-cover"
          />
          <div className="absolute text-xl top-35 right-[30px] cursor-pointer">
            <FiCamera className="text-white" />
          </div>
        </div>
        <div
          onClick={() => {
            profileImage.current.click();
          }}
          className="h-17.5 w-17.5 flex items-center justify-center  rounded-full overflow-hidden absolute top-[110px] left-[40px] z-10"
        >
          <img
            src={frontendProfileImage}
            alt="Profile Photo"
            className="object-cover cursor-pointer"
          />
        </div>
        <div className="w-5 h-5 absolute top-[145px] left-[92px] flex items-center justify-center bg-blue-400 rounded-full z-20 cursor-pointer text-white">
          <FaPlus />
        </div>

        <div className="w-full mt-4 flex flex-col justify-center items-center">
          <input
            type="text"
            placeholder="First Name"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2 "
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
            value={lastName}
            onChange={(e) => {
              setLastName(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="User Name"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
            value={userName}
            onChange={(e) => {
              setUserName(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="Headline"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
            value={headLine}
            onChange={(e) => {
              setHeadLine(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="Location"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
            value={location}
            onChange={(e) => {
              setLocation(e.target.value);
            }}
          />
          <input
            type="text"
            placeholder="Gender (Male/Female/Others)"
            className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
            value={gender}
            onChange={(e) => {
              setGender(e.target.value);
            }}
          />
          {/* Skills */}
          <div className="w-full border-2 rounded-lg p-4">
            <h1>Skills:</h1>
            {skills && (
              <ul>
                {skills.map((skill, index) => {
                  return (
                    <li
                      key={index}
                      className="flex justify-between items-center my-1 px-4 bg-gray-400 border-gray-400 border-2 rounded-lg"
                    >
                      <span>{skill}</span>
                      <RxCross2
                        onClick={() => removeSkill(skill)}
                        className="cursor-pointer"
                      />
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex">
              <input
                type="text"
                placeholder="add new skills"
                value={newSkill}
                onChange={(e) => {
                  setNewSkill(e.target.value);
                }}
                className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
              />
              <button
                onClick={() => addSkill()}
                className="w-24 h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
              >
                Add
              </button>
            </div>
          </div>

          {/* Education */}
          <div className="w-full border-2 rounded-lg p-4 mt-2">
            <h1>Education:</h1>
            {education && (
              <ul>
                {education.map((edu, index) => {
                  return (
                    <li
                      key={index}
                      className="flex justify-between items-center my-1 px-4 bg-gray-400 border-gray-400 border-2 rounded-lg"
                    >
                      <div>
                        <div>
                          <span>College: {edu.college}</span>
                        </div>
                        <div>
                          <span>Degree: {edu.degree}</span>
                        </div>
                        <div>
                          <span>Field of study: {edu.fieldOfStudy}</span>
                        </div>
                      </div>
                      <RxCross2
                        onClick={() => removeEducation(edu)}
                        className="cursor-pointer"
                      />
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex justify-center items-center">
              <div className="w-1/2 flex flex-col">
                <input
                  type="text"
                  placeholder="College"
                  value={newEducation.college}
                  onChange={(e) => {
                    setNewEducation({
                      ...newEducation,
                      college: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
                <input
                  type="text"
                  placeholder="Degree"
                  value={newEducation.degree}
                  onChange={(e) => {
                    setNewEducation({
                      ...newEducation,
                      degree: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
                <input
                  type="text"
                  placeholder="Field Of Study"
                  value={newEducation.fieldOfStudy}
                  onChange={(e) => {
                    setNewEducation({
                      ...newEducation,
                      fieldOfStudy: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
              </div>
              <div className="w-1/2 h-full flex justify-center items-center">
                <button
                  onClick={() => addEducation()}
                  className="w-24 h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="w-full border-2 rounded-lg p-4 mt-2">
            <h1>Experience:</h1>
            {experience && (
              <ul>
                {experience.map((exp, index) => {
                  return (
                    <li
                      key={index}
                      className="flex justify-between items-center my-1 px-4 bg-gray-400 border-gray-400 border-2 rounded-lg"
                    >
                      <div>
                        <div>
                          <span>Title: {exp.title}</span>
                        </div>
                        <div>
                          <span>Company: {exp.company}</span>
                        </div>
                        <div>
                          <span>Description: {exp.description}</span>
                        </div>
                      </div>
                      <RxCross2
                        onClick={() => removeExperience(exp)}
                        className="cursor-pointer"
                      />
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="flex justify-center items-center">
              <div className="w-1/2 flex flex-col">
                <input
                  type="text"
                  placeholder="Title"
                  value={newExperience.title}
                  onChange={(e) => {
                    setNewExperience({
                      ...newExperience,
                      title: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={newExperience.company}
                  onChange={(e) => {
                    setNewExperience({
                      ...newExperience,
                      company: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newExperience.description}
                  onChange={(e) => {
                    setNewExperience({
                      ...newExperience,
                      description: e.target.value,
                    });
                  }}
                  className="w-full bg-gray-100 h-11 border-2 rounded-lg p-2 m-2"
                />
              </div>
              <div className="w-1/2 h-full flex justify-center items-center">
                <button
                  onClick={() => addExperience()}
                  className="w-24 h-10 flex justify-center items-center my-2 text-blue-500 border-blue-500 border-2 rounded-full bg-transparent cursor-pointer hover:bg-blue-500 hover:text-white ease-in-out transition-all"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          onClick={() => {
            handleSaveProfile();
          }}
          disabled={saving}
          className="w-full px-2 py-1 mt-4 flex justify-center items-center rounded-full bg-blue-500 text-white hover:text-blue-500 hover:bg-black transition-all ease-in-out font-bold text-xl cursor-pointer"
        >
         { saving? "Saving..." :"Save edit"}
        </div>
      </div>
    </div>
  );
}

export default EditProfile;
