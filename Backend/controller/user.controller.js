import uploadCloudinary from "../config/cloudinary.js";
import Connection from "../model/connection.model.js";
import User from "../model/user.model.js";

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "user doesn't found!" });
    }
    // console.log(user);
    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "get current user error!" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, userName, headLine, location, gender } =
      req.body;

    const skills = req.body.skill ? JSON.parse(req.body.skill) : [];

    const education = req.body.education ? JSON.parse(req.body.education) : [];
    const experience = req.body.experience
      ? JSON.parse(req.body.experience)
      : [];

    let profileImage;
    let coverImage;

    // console.log(req.files);
    if (req.files.profileImage) {
      profileImage = await uploadCloudinary(req.files.profileImage[0].path);
    }

    if (req.files.coverImage) {
      coverImage = await uploadCloudinary(req.files.coverImage[0].path);
    }

    let user = await User.findByIdAndUpdate(
      req.userId,
      {
        firstName,
        lastName,
        userName,
        headLine,
        location,
        gender,
        skill: skills,
        education,
        experience,
        profileImage: profileImage,
        coverImage: coverImage,
      },
      { new: true },
    ).select("-password");

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Update profile error!" });
  }
};

export const getProfile = async (req, res) => {
  try {
    const { userName } = req.params;
    const userProfile = await User.findOne({ userName }).select("-password");
    if (!userProfile) {
      return res.status(400).json({ message: "user profile not found!!" });
    }

    return res.status(200).json(userProfile);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Cannaot find user!!" });
  }
};

export const search = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "query is required!!" });
    }
    const users = await User.find({
      $or: [
        { firstName: { $regex: query, $options: "i" } }, // regex is used in js to comparison
        { lastName: { $regex: query, $options: "i" } }, // "i" is used to make options insencetive
        { userName: { $regex: query, $options: "i" } },
        { skill: { $in: [query] } }, // $in is used to search in the array
      ],
    });

    return res.status(200).json(users);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Search error!!" });
  }
};

export const getSuggestedUsers = async (req, res) => {
  try {
    const currentUserId = req.userId;

    if (!currentUserId) {
      return res.status(400).json({ message: "Invalid user" });
    }

    const currentUser = await User.findById(currentUserId)
      .select("connection")
      .lean();

    if (!currentUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get users involved in pending requests
    const pendingConnections = await Connection.find({
      $or: [{ sender: currentUserId }, { receiver: currentUserId }],
      status: "pending",
    })
      .select("sender receiver")
      .lean();

    const excludedUserIds = new Set();

    // Add connected users
    currentUser.connection?.forEach((id) => {
      
        if (id) excludedUserIds.add(id.toString());
      
    });

    // Add pending users
    pendingConnections.forEach((conn) => {
      if(conn.sender)
      excludedUserIds.add(conn.sender.toString());
    if(conn.receiver)
      excludedUserIds.add(conn.receiver.toString());
    });

    // Add self
    excludedUserIds.add(currentUserId.toString());

    const suggestedUsers = await User.find({
      _id: { $nin: Array.from(excludedUserIds) },
    })
      .select("-password")
      .limit(20); // limit for performance

    return res.status(200).json(suggestedUsers);
  } catch (error) {
    console.error("Suggested users error:", error);
    return res
      .status(500)
      .json({ message: "Error while getting suggested users" });
  }
};
