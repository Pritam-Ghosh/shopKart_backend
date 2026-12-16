const mongoose = require("mongoose");
const dotenv = require("dotenv");
const { UserModel } = require("./model/UserModel");

dotenv.config();
const url = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.woyjlpa.mongodb.net/`
const createAdmin = async () => {
  try {
    await mongoose.connect(url);

    const name = "admin";
    const email = "admin@admin.com";
    const password = "admin@123";

    const existingUser = await UserModel.findOne({ email });

    if (existingUser) {
      console.log("An account with this email already exists.");
      return;
    }

    const admin = await UserModel.create({
      name,
      email,
      password,
      confirmPassword: password,
      role: "admin",
    });

    console.log("Admin account created:", admin.email);
  } catch (error) {
    console.error(error.message);
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();