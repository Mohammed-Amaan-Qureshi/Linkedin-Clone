import express from 'express'
import { login, logout, signup } from '../controller/auth.controller.js'

let authRouther = express.Router()

authRouther.post("/signup",signup)

authRouther.post("/login",login)

authRouther.get("/logout",logout)

export default authRouther