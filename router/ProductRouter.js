const express = require("express")

const { protectedRoute } = require("../middleware/AuthMiddleware")
const { handleIsAdmin } = require("../middleware/IsAdminMiddleware")
const { handleCreateProduct, handleGetAllProduct, handleGetProduct, handleUpdateProduct, handleDeleteProduct, handleGetProductsByCategory } = require("../controller/ProductController")
const ProductRouter = express.Router()


ProductRouter
    .post("/createProduct", protectedRoute, handleIsAdmin, handleCreateProduct)
    .get("/allProduct", handleGetAllProduct)
    .get("/getProduct/:slug", handleGetProduct)
    .get("/category/:slug", handleGetProductsByCategory)
    .patch("/updateProduct/:id", protectedRoute, handleIsAdmin, handleUpdateProduct)
    .delete("/deleteProduct/:id", protectedRoute, handleIsAdmin, handleDeleteProduct)

module.exports = { ProductRouter }