
const { UserModel } = require("../model/UserModel");
const { sendEmail } = require("../service/EmailSender");
const util = require('util')
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const promisify = util.promisify
const promisifyJWTSign = promisify(jwt.sign);
const promisifyJWTverify = promisify(jwt.verify);
const cookieParser = require("cookie-parser");
const { CategoryModel } = require("../model/CategoryModel");

const handleCreateCategory = async (req, resp) => {
    try {
        const categoryObject = req.body;

        const alreadyCategory = await CategoryModel.findOne({ name: categoryObject.name })

        if (alreadyCategory) {
            return resp.status(200).json({
                status: "failure",
                message: "already in list!"
            });
        }

        const newCategoryObject = await CategoryModel.create(categoryObject)
        return resp.status(201).json({
            status: "success",
            message: "category successfully",
            newObject: newCategoryObject
        });

    } catch (err) {
        console.error("Welcome email failed:", err.message);
    }
}

const handleGetAllCategory = async (req, resp) => {
    try {

        const category = await CategoryModel.find()

        return resp.status(201).json({
            status: "success",
            message: "category successfully",
            category: category
        });

    } catch (err) {
        console.error("Welcome email failed:", err.message);
        return resp.status(500).json({
            status: "failure",
            message: "Internal server error"
        });
    }
}
const handleGetCategory = async (req, resp) => {
    try {
   const { id } = req.params;
        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Category ID is required",
            });
        }



        const getCategory = await CategoryModel.findById(id);

        if (!getCategory) {
            return resp.status(404).json({
                status: "failure",
                message: "Category not found",
            });
        }

        return resp.status(200).json({
            status: "success",
            message: "Category deleted successfully",
            category: getCategory,
        });


    } catch (err) {
        console.error("Welcome email failed:", err.message);
    }
}

const handleUpdateCategory = async (req, resp) => {
    try {
      const { name, slug } = req.body;
const {id} = req.params;
        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Category ID is required",
            });
        }

        const updatedCategory = await CategoryModel.findByIdAndUpdate(
            id,
            { name, slug },
            {
                new: true,
                runValidators: true,
            }
        );
        if (!updatedCategory) {
            return resp.status(404).json({
                status: "failure",
                message: "Category not found",
            });
        }

        return resp.status(200).json({
            status: "success",
            message: "Category updated successfully",
            category: updatedCategory,
        });

    } catch (err) {
        console.error("Welcome email failed:", err.message);
    }
}
const handleDeleteCategory = async (req, resp) => {
    try {
   const { id } = req.params;
        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Category ID is required",
            });
        }

        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Category ID is required",
            });
        }

        const deletedCategory = await CategoryModel.findByIdAndDelete(id);

        if (!deletedCategory) {
            return resp.status(404).json({
                status: "failure",
                message: "Category not found",
            });
        }

        return resp.status(200).json({
            status: "success",
            message: "Category deleted successfully",
            category: deletedCategory,
        });


    } catch (err) {
        console.error("Welcome email failed:", err.message);
    }
}
module.exports = {
    handleCreateCategory,
    handleGetAllCategory,
    handleGetCategory,
    handleUpdateCategory,
    handleDeleteCategory
}