
const { UserModel } = require("../model/UserModel");
const { sendEmail } = require("../service/EmailSender");
const util = require('util')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const promisify = util.promisify
const promisifyJWTSign = promisify(jwt.sign);
const promisifyJWTverify = promisify(jwt.verify);
const cookieParser = require("cookie-parser");

const handleSignup = async (req, resp) => {
    try {
        const userObject = req.body;

        if (!userObject || Object.keys(userObject).length === 0) {
            return resp.status(400).json({
                status: "failure",
                message: "Please fill in all fields"
            });
        }

        const existingUser = await UserModel.findOne({
            email: userObject.email
        });

        if (existingUser) {
            return resp.status(409).json({
                status: "failure",
                message: "You are already registered!"
            });
        }

        const user = await UserModel.create(userObject);

        try {
            await sendEmail({
                to: user.email,
                subject: "Welcome to ShopKart!",
                text: `Hello ${user.name}, welcome to ShopKart!`,
                template: "welcome.ejs",
                data: {
                    name: user.name,
                    shopUrl: "http://localhost:3000",
                    year: new Date().getFullYear()
                }
            });

            console.log("Welcome email sent successfully");

        } catch (err) {
            console.error("Welcome email failed:", err.message);
        }

        return resp.status(201).json({
            status: "success",
            message: "Signup successfully",
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "Internal server error",
            error: err.message
        });
    }
};

const handleLogin = async (req, resp) => {

    try {
        const { email, password } = req.body
        const user = await UserModel.findOne({ email: email });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            return resp.status(400).json({
                status: "failure",
                message: "email or passowrd incorrect"
            });
        }

        const authToken = await promisifyJWTSign({ userId: user._id }, process.env.JWT_SECRET_KEY)

        resp.cookie("userInfo", authToken, {
            maxAge: 1000 * 60 * 60 * 24,
            httpOnly: true
        })
        return resp.status(200).json({
            status: "success",
            message: "login sucessfully",
            user: user
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "Internal server error",
            error: err.message
        });
    }
}

const handleProfile = async (req, resp) => {

    try {
        const id = req.userId
        const user = await UserModel.findById(id);

        if (!user) {
            return resp.status(404).json({
                status: "failure",
                message: "user not found",

            });
        }

        return resp.status(200).json({
            status: "success",
            message: "profile sucessfully",
            user: user
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "Internal server error",
            error: err.message
        });
    }
}

function generateOTP() {
    return Math.floor(100000 + Math.random() * 900000);
}

const handleForgetPassword = async (req, resp) => {
    try {
        // const { email } = req.body;

        if (!req.body.email) {
            return resp.status(400).json({
                status: "failure",
                message: "Please enter your email"
            });
        }

        const user = await UserModel.findOne({ email: req.body.email });

        if (!user) {
            return resp.status(404).json({
                status: "failure",
                message: "User not found"
            });
        }

        const otp = String(generateOTP());
        await user.save({ validateBeforeSave: false });
        const expiryMinutes = 10;

        user.otp = otp;
        user.otpExpiry = Date.now() + 1000 * 60 * expiryMinutes;

        await user.save({ validateBeforeSave: false });

        await sendEmail({
            to: user.email,
            subject: "ShopKart - Password Reset OTP",
            text: `Your OTP is ${otp}. It expires in ${expiryMinutes} minutes.`,
            template: "otp.ejs",
            data: {
                name: user.name,
                otp,
                expiryMinutes
            }
        });

        return resp.status(200).json({
            status: "success",
            message: "OTP sent successfully",
            otp: user.otp
        });

    } catch (err) {
        console.error("Forget password error:", err.message);

        return resp.status(500).json({
            status: "failure",
            message: "Internal server error"
        });
    }
};


const handleResetPassword = async (req, resp) => {
    try {
        const { email, otp, password, confirmPassword } = req.body;

        if (!email || !otp || !password || !confirmPassword) {
            return resp.status(400).json({
                status: "failure",
                message: "Please fill in all fields"
            });
        }

        if (password !== confirmPassword) {
            return resp.status(400).json({
                status: "failure",
                message: "Password and confirm password do not match"
            });
        }

        const user = await UserModel.findOne({ email });
        console.log("Database OTP:", user?.otp);
        console.log("Database OTP Expiry:", user?.otpExpiry);
        console.log("Received OTP:", otp);
        if (!user) {
            return resp.status(404).json({
                status: "failure",
                message: "User not found"
            });
        }

        if (!user.otp || !user.otpExpiry) {
            return resp.status(400).json({
                status: "failure",
                message: "OTP not found. Please request a new OTP"
            });
        }

        if (Date.now() > new Date(user.otpExpiry).getTime()) {
            return resp.status(401).json({
                status: "failure",
                message: "OTP expired. Please request a new OTP"
            });
        }

        if (String(user.otp) !== String(otp).trim()) {
            return resp.status(400).json({
                status: "failure",
                message: "Incorrect OTP"
            });
        }
        user.password = password;
        user.confirmPassword = confirmPassword;
        user.otp = undefined;
        user.otpExpiry = undefined;

        await user.save();

        return resp.status(200).json({
            status: "success",
            message: "Password reset successfully"
        });

    } catch (err) {
        console.error("Reset password error:", err.message);

        return resp.status(500).json({
            status: "failure",
            message: "Internal server error"
        });
    }
};


const handleLogout = async (req, resp) => {
    try {
        resp.clearCookie("userInfo")
        
 return resp.status(200).json({
      status: "success",
      message: "Logout Successfully",
 })

    } catch (err) {
        console.error("Reset password error:", err.message);

        return resp.status(500).json({
            status: "failure",
            message: "Internal server error"
        });
    }
};

module.exports = {
    handleSignup,
    handleLogin,
    handleProfile,
    handleForgetPassword,
    handleResetPassword,
    handleLogout
};
