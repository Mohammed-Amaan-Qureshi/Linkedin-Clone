import express from 'express'
import isAuth from '../middleware/isAuth.js'
import { getCurrentUser, getProfile, getSuggestedUsers, search, updateProfile } from '../controller/user.controller.js'
import upload from '../middleware/multer.js'

const userRouter = express.Router()

userRouter.get('/currentuser',isAuth,getCurrentUser)
userRouter.put('/updateProfile',isAuth,upload.fields([
    {name: "profileImage", maxCount: 1},
    {name: "coverImage", maxCount: 1},
]),updateProfile)
userRouter.get('/profile/:userName',isAuth,getProfile)
userRouter.get('/search',isAuth,search)
userRouter.get('/suggested-users',isAuth,getSuggestedUsers)

export default userRouter