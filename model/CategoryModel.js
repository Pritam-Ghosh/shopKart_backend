
const mongoose = require("mongoose")


const categorySchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true,
        unique: true
    },
    slug: {
        type: String,
        required: [true, "Category slug is required"],
        lowercase: true,
        trim: true,
        unique: true
    },

}, {
    timestamps: true,
})


const CategoryModel = mongoose.model("CategoryModel", categorySchema)


module.exports= {CategoryModel}