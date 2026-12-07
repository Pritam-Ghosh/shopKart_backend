const express = require("express")
const { handleSignup, handleLogin, handleProfile, handleForgetPassword, handleResetPassword, handleLogout } = require("../controller/AuthController")
const { protectedRoute } = require("../middleware/AuthMiddleware")
const AuthRouter = express.Router()


AuthRouter
    .post("/signup", handleSignup)
    .post("/login", handleLogin)
    .get("/profile", protectedRoute, handleProfile)
    .patch("/forgetPassword", handleForgetPassword)
    .patch("/resetPassword", handleResetPassword)
    .post("/logout", handleLogout)

module.exports = { AuthRouter }