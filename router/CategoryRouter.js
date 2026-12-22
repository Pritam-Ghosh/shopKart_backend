const express = require("express")

const { protectedRoute } = require("../middleware/AuthMiddleware")
const { handleCreateCategory, handleGetAllCategory, handleUpdateCategory, handleDeleteCategory, handleGetCategory } = require("../controller/CategoryController")
const { handleIsAdmin } = require("../middleware/IsAdminMiddleware")
const CategoryRouter = express.Router()


CategoryRouter
    .post("/createCategory", protectedRoute, handleIsAdmin, handleCreateCategory)
    .get("/allCategory", handleGetAllCategory)
            .get("/getCategory/:id", handleGetCategory)    
        .patch("/updateCategory/:id", protectedRoute, handleIsAdmin, handleUpdateCategory)    
            .delete("/deleteCategory/:id", protectedRoute, handleIsAdmin, handleDeleteCategory)

module.exports = { CategoryRouter }