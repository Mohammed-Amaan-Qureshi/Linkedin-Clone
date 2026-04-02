import React, { useContext, useEffect, useState } from "react";
import { userDataContext } from "../context/UserContext";
// import { FcLike } from "react-icons/fc";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";

import { FaRegComment } from "react-icons/fa";
import { IoMdShareAlt } from "react-icons/io";
import { BiRepost } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import moment from "moment";
import axios from "axios";
import { authDataContext } from "../context/AuthContext";
import { TbArrowBigRightFilled } from "react-icons/tb";
import ConnectionButton from "./ConnectionButton";

function Post({
  id,
  author,
  name,
  userName,
  headLine,
  profileImage,
  image,
  description,
  createdAt,
  like,
  comment,
}) {
  const [more, setMore] = useState(false);
  const { serverUrl } = useContext(authDataContext);
  const { userData, handleGetProfile, socket } = useContext(userDataContext);

  const [likes, setLikes] = useState([]);

  const likePost = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/post/like/${id}`, {
        withCredentials: true,
      });
      setLikes(result.data.like);
    } catch (error) {
      console.log(error);
    }
  };

  const [commentSection, setCommentSection] = useState(false);
  const [commentContent, setCommentContent] = useState("");
  const [comments, setComments] = useState([]);

  const commentPost = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${serverUrl}/api/post/comment/${id}`,
        { content: commentContent },
        { withCredentials: true }
      );
      setComments(result.data.comment);
      console.log(result.data);
      setCommentContent("");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    socket.on("likeUpdated", ({ postId, likes }) => {
      if (postId === id) {
        setLikes(likes);
      }
    });
    socket.on("commentUpdated", ({ postId, comm }) => {
      if (postId === id) {
        setComments(comm);
      }
    });

    return () => {
      socket.off("likeUpdated");
      socket.off("commentUpdated");
    };
  }, [id, socket]);

  useEffect(() => {
    setLikes(like);
    setComments(comment);
  }, [like, comment]);

  return (
    <div className="w-full min-h-50 flex flex-col items-center  bg-white rounded-xl shadow-2xl">
      {/* first div */}
      <div className="h-20 w-full p-4 flex items-center justify-between cursor-pointer">
        <div
          onClick={() => {
            handleGetProfile(userName);
          }}
          className="flex gap-2 items-center"
        >
          <div className="w-16 h-16 rounded-full overflow-hidden">
            <img
              src={profileImage}
              alt="Profile Image"
              className="w-auto h-full flex items-center justify-center cursor-pointer"
            />
          </div>

          <div className="font-semibold text-lg">
            {name}
            <h1 className="font-semibold text-sm text-blue-500">{headLine}</h1>
            {/* time showing */}
            <h1 className="font-semibold text-sm text-gray-700">
              {moment(createdAt).fromNow()}
            </h1>
          </div>
        </div>

        {userData._id !== author._id && (
          <div>
            <ConnectionButton userId={author?._id} />
          </div>
        )}
      </div>

      {/* Second div */}
      <div
        className={` ${
          !more ? "h-8 overflow-hidden" : " h-auto overflow-auto"
        } w-full m-2 p-2`}
      >
        {description}
      </div>

      {/* Third div */}
      <div
        onClick={() => {
          setMore((prev) => !prev);
        }}
        className="cursor-pointer"
      >
        { description.length >= 1 ?
        more ?  "read less..." : "read more......" : ""}
      </div>

      {/* Fourth div */}
      {image && (
        <div>
          <img src={image} alt="" className="w-auto h-75" />
        </div>
      )}

      {/* Fifth div */}
      <div className="w-full flex flex-col items-center justify-center gap-4 p-4 my-4">
        <div className="w-full flex items-center justify-center gap-4">
          <div onClick={likePost} className="text-3xl flex  items-center gap-2">
            {likes.includes(userData?._id) ? (
              <FaHeart className="text-red-500 cursor-pointer" />
            ) : (
              <CiHeart className="cursor-pointer" />
            )}
            <h1 className="text-lg select-none">{likes?.length}</h1>
          </div>
          <div
            onClick={() => {
              setCommentSection((prev) => !prev);
            }}
            className="text-3xl flex items-center gap-2"
          >
            <FaRegComment className="cursor-pointer" />
            <h1 className="text-lg select-none">{comments?.length}</h1>
          </div>
          <div>
            <IoMdShareAlt className="text-3xl cursor-pointer" />
          </div>
          <div>
            <BiRepost className="text-3xl cursor-pointer" />
          </div>
        </div>

        {/* Comment Section */}
        {commentSection && (
          <div className="h-full w-full flex items-center justify-center overflow-hidden z-30">
            <div
              onClick={() => setCommentSection(false)}
              className="h-full w-full overflow-hidden fixed top-0  bg-black opacity-50 "
            ></div>
            <div className="h-100 lg:w-[50%] w-full rounded-t-4xl p-8 text-white bg-black fixed bottom-0 left[50%] z-40">
              <div className="w-full h-auto p-4 rounded-2xl">
                <form className="flex gap-2">
                  <input
                    type="text"
                    placeholder="leave a comment"
                    className="w-full px-4 bg-gray-700 rounded-2xl"
                    value={commentContent}
                    onChange={(e) => {
                      setCommentContent(e.target.value);
                    }}
                  />
                  <button
                    onClick={commentPost}
                    className="bg-blue-400 rounded-full p-4"
                  >
                    <TbArrowBigRightFilled />
                  </button>
                </form>
              </div>

              <div className="h-70 w-full bg-gray-800 rounded-2xl overflow-auto">
                {comments.map((comm, index) => {
                  return (
                    <div
                      key={index}
                      className="w-full h-auto p-4 border-y border-gray-500"
                    >
                      <div className="w-full flex gap-4">
                        <div className="h-10.5 w-10.5 rounded-full flex justify-items-center overflow-hidden">
                          <img
                            src={comm?.user?.profileImage}
                            alt="Profile Image"
                          />
                        </div>
                        <div className="w-[80%]">
                          <p className="text-sm">
                            {moment(comm?.createdAt).fromNow()}
                          </p>
                          <h1>
                            {comm?.user?.firstName + " " + comm?.user?.lastName}
                          </h1>
                          <p>{comm?.content}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        <div className="w-full h-0.5 bg-black"></div>
      </div>
    </div>
  );
}

export default Post;
