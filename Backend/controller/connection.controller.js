import Connection from "../model/connection.model.js";
import User from "../model/user.model.js";
import { io, userSocketMap } from "../index.js";
import Notification from "../model/notification.model.js";

export const sendConnection = async (req, res) => {
  try {
    const senderId = req.userId;
    const { receiverId } = req.params;

    const user = await User.findById(receiverId);

    if (senderId === receiverId) {
      return res
        .status(400)
        .json({ message: "cannot send connection to yourself!!" });
    }

    if (user.connection.includes(senderId)) {
      return res.status(400).json({ message: "you are already connected!!" });
    }

    const existingConnection = await Connection.findOne({
      sender: senderId,
      receiver: receiverId,
      status: "pending",
    });
    if (existingConnection) {
      return res
        .status(400)
        .json({ message: "your connection request is pending!!" });
    }

    const newConnectionRequest = await Connection.create({
      sender: senderId,
      receiver: receiverId,
    });

    const receivedSocketId = userSocketMap.get(receiverId);
    const senderSocketId = userSocketMap.get(senderId);

    if (receivedSocketId) {
      io.to(receivedSocketId).emit("statusUpdate", {
        updatedUserId: senderId,
        newStatus: "received",
      });
    }

    if (senderSocketId) {
      io.to(senderSocketId).emit("statusUpdate", {
        updatedUserId: receiverId,
        newStatus: "pending",
      });
    }

    return res.status(200).json(newConnectionRequest);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Error while creating connection request!!" + error });
  }
};

export const acceptConnectionRequest = async (req, res) => {
  try {
    const { connectionId } = req.params;
    const userId = req.userId;

    const connection = await Connection.findById(connectionId);
    if (!connection) {
      return res.status(400).json({ message: "connection does not exists!!" });
    }

    if (connection.status != "pending") {
      return res
        .status(400)
        .json({ message: "connection request under process!!" });
    }

    connection.status = "accepted";
    const notification = await Notification.create({
      receiver: connection.sender,
      type: "connectionAccepted",
      sender: userId,
    });
    await connection.save();

    await User.findByIdAndUpdate(userId, {
      $addToSet: { connection: connection.sender._id },
    });

    await User.findByIdAndUpdate(connection.sender._id, {
      $addToSet: { connection: userId },
    });

    const receivedSocketId = userSocketMap.get(
      connection.receiver._id.toString(),
    );
    const senderSocketId = userSocketMap.get(connection.sender._id.toString());

    if (receivedSocketId) {
      io.to(receivedSocketId).emit("statusUpdate", {
        updatedUserId: connection.sender._id,
        newStatus: "disconnect",
      });
    }

    if (senderSocketId) {
      io.to(senderSocketId).emit("statusUpdate", {
        updatedUserId: connection.receiver._id,
        newStatus: "disconnect",
      });
    }

    return res.status(200).json({ message: "connection accepted" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Error while accepting connection request!!" });
  }
};

export const rejectConnectionRequest = async (req, res) => {
  try {
    const { connectionId } = req.params;

    const connection = await Connection.findById(connectionId);
    if (!connection) {
      return res.status(400).json({ message: "connection does not exists!!" });
    }

    if (connection.status != "pending") {
      return res
        .status(400)
        .json({ message: "connection request under process!!" });
    }

    connection.status = "rejected";
    await connection.save();

    return res.status(200).json({ message: "connection rejected" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Error while rejected connection request!!" });
  }
};

export const getConnectionStatus = async (req, res) => {
  try {
    const currentUserId = req.userId;
    const targetUserId = req.params.userId;

    if (!currentUserId || !targetUserId) {
      return res.status(400).json({ message: "Invalid request" });
    }

    // Prevent self connection
    if (currentUserId.toString() === targetUserId.toString()) {
      return res
        .status(400)
        .json({ message: "You cannot connect with yourself" });
    }

    const [currentUser, targetUser] = await Promise.all([
      User.findById(currentUserId).lean(),
      User.findById(targetUserId).lean(),
    ]);

    if (!currentUser || !targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    // Already connected
    const isConnected = currentUser.connection?.some(
      (id) => id.toString() === targetUserId.toString()
    );

    if (isConnected) {
      return res.json({ status: "disconnect" });
    }

    // Check pending request
    const pendingRequest = await Connection.findOne({
      $or: [
        { sender: currentUserId, receiver: targetUserId },
        { sender: targetUserId, receiver: currentUserId },
      ],
      status: "pending",
    }).lean();

    if (pendingRequest) {
      if (pendingRequest.sender.toString() === currentUserId.toString()) {
        return res.json({ status: "pending" });
      } else {
        return res.json({
          status: "received",
          requestId: pendingRequest._id,
        });
      }
    }

    return res.json({ status: "connect" });
  } catch (error) {
    console.error("Get connection status error:", error);
    return res
      .status(500)
      .json({ message: "Error while getting connection status" });
  }
};

export const removeConnection = async (req, res) => {
  try {
    const myId = req.userId;
    const otherUserId = req.params.userId;

    await User.findByIdAndUpdate(myId, {
      $pull: { connection: otherUserId },
    });

    await User.findByIdAndUpdate(otherUserId, {
      $pull: { connection: myId },
    });

    const receivedSocketId = userSocketMap.get(otherUserId);
    const senderSocketId = userSocketMap.get(myId);

    if (receivedSocketId) {
      io.to(receivedSocketId).emit("statusUpdate", {
        updatedUserId: myId,
        newStatus: "connect",
      });
    }

    if (senderSocketId) {
      io.to(senderSocketId).emit("statusUpdate", {
        updatedUserId: otherUserId,
        newStatus: "connect",
      });
    }

    return res
      .status(200)
      .json({ message: "connection removed successfully." });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Error while removing/dissconnecting connection status!!",
    });
  }
};

export const getConnectionRequest = async (req, res) => {
  try {
    const myId = req.userId;
    const requests = await Connection.find({
      receiver: myId,
      status: "pending",
    }).populate(
      "sender",
      "firstName lastName email userName headline profileImage",
    );

    return res.status(200).json(requests);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Error while getting connection request!!" });
  }
};

export const getUserConnection = async (req, res) => {
  try {
    const myId = req.userId;
    const user = await User.findById(myId).populate(
      "connection",
      "firstName lastName userName headline profileImage connections",
    );

    return res.status(200).json(user.connection);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "Error while getting user connection!!" });
  }
};
