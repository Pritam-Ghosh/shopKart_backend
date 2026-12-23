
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
const { ProductModel } = require("../model/ProductModel");
const cloudinary = require("../service/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "shopkart/products" },
            (error, result) => {
                if (error) return reject(error);
                resolve(result);
            }
        );

        streamifier.createReadStream(buffer).pipe(stream);
    });
};

const handleCreateProduct = async (req, resp) => {
    try {
        const productObject = req.body;

        const alreadyProduct = await ProductModel.findOne({ name: productObject.name })

        if (alreadyProduct) {
            return resp.status(200).json({
                status: "failure",
                message: "already in list!"
            });
        }

        if (req.files && req.files.length > 0) {
            const uploads = await Promise.all(req.files.map((file) => uploadToCloudinary(file.buffer)));
            productObject.images = uploads.map((result) => result.secure_url);
        }

        const newProductObject = await ProductModel.create(productObject)
        return resp.status(201).json({
            status: "success",
            message: "product created successfully",
            newObject: newProductObject
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error"
        });
    }
}

const handleGetAllProduct = async (req, resp) => {
    try {

        const productObject = await ProductModel.find()

        if (!productObject) {
            return resp.status(200).json({
                status: "failure",
                message: "no product found"
            });
        }

        return resp.status(201).json({
            status: "success",
            message: "category successfully",
            productObject: productObject
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error"
        });
    }
}

const handleGetProductsByCategory = async (req, resp) => {
    try {
 const { slug } = req.params
         if (!slug) {
            return resp.status(400).json({
                status: "failure",
                message: "Product ID is required",
            });
        }

        const category = await CategoryModel.findOne({ slug });

if (!category) {
    return resp.status(404).json({
        status: "failure",
        message: "Category not found",
    });
}
        const productObject = await ProductModel.find({
       category: category._id,
            isActive: true
        }).populate("category","name slug")
if (productObject.length === 0) {
            return resp.status(200).json({
                status: "failure",
                message: "no product found"
            });
        }

        return resp.status(201).json({
            status: "success",
            message: "category successfully",
            category: category,
            productObject: productObject
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error"
        });
    }
}

const handleGetProduct = async (req, resp) => {
    try {
        const { slug } = req.params
        const productObject = await ProductModel.findOne({slug,
            isActive: true}).populate("category", "name slug");

        if (!productObject) {
            return resp.status(200).json({
                status: "failure",
                message: "no product found"
            });
        }

        return resp.status(201).json({
            status: "success",
            message: "category successfully",
            productObject: productObject
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error",
            error: err.message
        });
    }
}

const handleUpdateProduct = async (req, resp) => {
    try {
        const { id } = req.params
        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Product ID is required",
            });
        }

        const productObject = req.body

        if (req.files && req.files.length > 0) {
            const uploads = await Promise.all(req.files.map((file) => uploadToCloudinary(file.buffer)));
            productObject.images = uploads.map((result) => result.secure_url);
        } else {
            delete productObject.images;
        }

        const product = await ProductModel.findByIdAndUpdate(id,productObject,{
                new: true,
                runValidators: true,
            })

        if (!product) {
            return resp.status(404).json({
                status: "failure",
                message: "no product found"
            });
        }

        return resp.status(200).json({
            status: "success",
            message: "product updated successfully",
            product: product
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error",
            error: err.message
        });
    }
}

const handleDeleteProduct = async (req, resp) => {
    try {
        const { id } = req.params
        if (!id) {
            return resp.status(400).json({
                status: "failure",
                message: "Product ID is required",
            });
        }

        const product = await ProductModel.findByIdAndDelete(id)

        if (!product) {
            return resp.status(404).json({
                status: "failure",
                message: "no product found"
            });
        }

        return resp.status(200).json({
            status: "success",
            message: "product deleted successfully",
            
            product: product
        });

    } catch (err) {
        return resp.status(500).json({
            status: "failure",
            message: "internal server error",
            error: err.message
        });
    }
}
module.exports = {
    handleCreateProduct,
    handleGetAllProduct,
    handleGetProduct,
    handleUpdateProduct,
    handleDeleteProduct,
    handleGetProductsByCategory
}