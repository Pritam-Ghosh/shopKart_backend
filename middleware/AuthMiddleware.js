const { UserModel } = require("../model/UserModel")
const dotenv = require("dotenv");
const jwt = require('jsonwebtoken');
const util = require("util")
const promisify = util.promisify
const promisifyJWTSign = promisify(jwt.sign);
const promisifyJWTverify = promisify(jwt.verify);
const cookieParser = require('cookie-parser');


const protectedRoute = async (req, resp, next) => {
    try {
        if (!req.cookies || !req.cookies.userInfo) {
            return resp.status(400).json({
                status: "failure",
                message: "Please login again!",

            });
        }

        const authToken = await req.cookies.userInfo;
        const unlockToken = await promisifyJWTverify(authToken, process.env.JWT_SECRET_KEY)
        req.userId = unlockToken.userId

        next()
    } catch (err) {
        return resp.status(500).json({
            status: "failure",


        });
    }
}

module.exports = { protectedRoute }
