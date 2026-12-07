const mongoose = require("mongoose")
const bcrypt = require('bcrypt');
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "name is require"]
        },
        email: {
            type: String,
            required: [true, "email is require"]
        },
        password: {
            type: String,
            required: [true, "password is require"],
            maxlength: 10
        },
        confirmPassword: {
            type: String,
            required: [true, "confirmPassword is require"],
            validate: [function () {
                this.password = this.confirmPassword
            }, "confrim password shoud be equal to password",]
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        },
        otp: {
            type: String,
        },
        otpExpiry: {
            type: Date
        }
    }
)

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return
    this.password = await bcrypt.hash(this.password, 12)
    this.confirmPassword = undefined
    
})

const UserModel = mongoose.model("shopKartUser",userSchema);

module.exports = {
    UserModel
}