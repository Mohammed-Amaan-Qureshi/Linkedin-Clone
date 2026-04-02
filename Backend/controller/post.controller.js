import uploadCloudinary from "../config/cloudinary.js";
import { io } from "../index.js";
import Notification from "../model/notification.model.js";
import Post from "../model/post.model.js";

export const createPost = async (req, res) => {
  try {
    const { description } = req.body;
    let newPost;
    if (req.file) {
      const image = await uploadCloudinary(req.file.path);
      newPost = await Post.create({
        author: req.userId,
        description,
        image,
      });
    } else {
      newPost = await Post.create({
        author: req.userId,
        description,
      });
    }

    return res.status(200).json(newPost);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Error while creating post!!" });
  }
};

export const getPost = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "firstName lastName userName headLine profileImage")
      .populate("comment.user", "firstName lastName headLine profileImage")
      .sort({ createdAt: -1 });
    // console.log(posts);
    return res.status(200).json(posts);
  } catch (error) {
    console.log(error);
    return res.status(400).json({ message: "Cannot access post!!" });
  }
};

export const like = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;
    const post = await Post.findById(postId);
    
    if (!post) {
      return res.status(400).json({ message: "Post not found!!" });
    }
    
    if (post.like.includes(userId)) {
      post.like = post.like.filter((id) => {
        return id.toString() !== userId;
      });
    } else {
      post.like.push(userId);
      if(post.author.toString() !== userId){
          await Notification.create({
          receiver: post.author,
          sender: userId,
          type: "like",
          relatedPost: postId
        })
      }
    }

    await post.save();
    
    io.emit("likeUpdated", {postId, likes: post.like})

    return res.status(200).json(post);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Like error!!" });
  }
};

export const comment = async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.userId;
    const {content} = req.body
    const post = await Post.findByIdAndUpdate(postId,{
        $push: {comment: {content,user: userId}}
    },{new: true})
    .populate("comment.user","firstName lastName headLine profileImage")
    // await post.populate("comments.user", "firstName lastName profileImage");

    if(post.author.toString() !== userId){
        await Notification.create({
        sender: userId,
        receiver: post.author,
        type: "comment",
        relatedPost: post
      })
    }

    io.emit("commentUpdated", {postId, comm: post.comment})

    return res.status(200).json(post);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Comment error!!",error });
  }
};
