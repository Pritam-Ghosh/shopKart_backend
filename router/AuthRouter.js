const express = require("express")
const { handleSignup, handleLogin, handleProfile } = require("../controller/AuthController")
const { protectedRoute } = require("../middleware/AuthMiddleware")
const AuthRouter = express.Router()


AuthRouter
.post("/signup",handleSignup)
.post("/login",handleLogin)
.get("/profile",protectedRoute,handleProfile)
module.exports = {AuthRouter}