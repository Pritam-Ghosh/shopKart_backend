const mongoose = require("mongoose")


const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CategoryModel",
            required: true,
        },
        brand: {
            type: String,
            trim: true,
        }, price: {
            type: Number,
            required: true,
            min: 0,
        },
        mrp: {
            type: Number,
            required: true,
            min: 0,
        },
        images: [
            { type: String }
        ],
        stock: {
            type: Number,
            default: 0,
            min: 0,
        },
        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
)

const ProductModel = mongoose.model("ProductModel", productSchema)

module.exports = { ProductModel }


