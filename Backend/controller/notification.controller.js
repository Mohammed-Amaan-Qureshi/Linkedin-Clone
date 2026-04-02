import Notification from "../model/notification.model.js";

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      receiver: req.userId,
    })
      .populate("sender", "firstName lastName profileImage")
      .populate("relatedPost", "image description")
      .sort({ createdAt: -1 });

    return res.status(200).json(notifications);
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "error while getting notification" });
  }
};

export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;
    await Notification.findOneAndDelete({_id:id, receiver: req.userId});
    return res
      .status(200)
      .json({ messsage: "notification deleted successfully." });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "error while deleting notification!!" });
  }
};

export const clearAllNotifications = async (req, res) => {
  try {
    await Notification.deleteMany({receiver: req.userId});
    return res
      .status(200)
      .json({ messsage: "all notifications deleted successfully." });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ message: "error while deleting all notifications!!" });
  }
};
