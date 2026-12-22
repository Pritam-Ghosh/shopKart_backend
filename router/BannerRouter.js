
const express = require("express");
const router = express.Router();

const {
  handleCreateBanner,
  handleGetAllBanners,
  handleGetActiveBanners,
  handleUpdateBanner,
  handleDeleteBanner,
} = require("../controller/BannerController");

router
.post("/create", handleCreateBanner)
.get("/getAll", handleGetAllBanners)
.get("/getActive", handleGetActiveBanners)
.patch("/update/:id", handleUpdateBanner)
.delete("/delete/:id", handleDeleteBanner)

module.exports = router;
