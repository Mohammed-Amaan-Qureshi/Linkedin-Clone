import express from "express"
import { clearAllNotifications, deleteNotification, getNotifications } from "../controller/notification.controller.js"
import isAuth from "../middleware/isAuth.js"

const notificationRouter = express.Router()

notificationRouter.get("/get",isAuth,getNotifications)
notificationRouter.delete("/delete-one/:id",isAuth,deleteNotification)
notificationRouter.delete("/delete-all",isAuth,clearAllNotifications)

export default notificationRouter