const express = require("express")
const { handleSignup, handleLogin, handleProfile, handleForgetPassword } = require("../controller/AuthController")
const { protectedRoute } = require("../middleware/AuthMiddleware")
const AuthRouter = express.Router()


AuthRouter
.post("/signup",handleSignup)
.post("/login",handleLogin)
.get("/profile",protectedRoute,handleProfile)
.post("/forgetPassword",handleForgetPassword)
module.exports = {AuthRouter}