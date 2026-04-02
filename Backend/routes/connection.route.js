import express from "express"
import isAuth from "../middleware/isAuth.js"
import { acceptConnectionRequest, getConnectionRequest, getConnectionStatus, getUserConnection, rejectConnectionRequest, removeConnection, sendConnection } from "../controller/connection.controller.js"


const connectionRouter = express.Router()

connectionRouter.post("/send/:receiverId", isAuth, sendConnection)
connectionRouter.put("/accept/:connectionId", isAuth, acceptConnectionRequest)
connectionRouter.put("/reject/:connectionId", isAuth, rejectConnectionRequest)
connectionRouter.get("/get-status/:userId", isAuth, getConnectionStatus)
connectionRouter.delete("/remove/:userId", isAuth, removeConnection)
connectionRouter.get("/requests", isAuth, getConnectionRequest)
connectionRouter.get("/", isAuth, getUserConnection)

export default connectionRouter