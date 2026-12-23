
const express = require("express");
const router = express.Router();
const upload = require("../middleware/UploadMiddleware");

const {
  handleCreateBanner,
  handleGetAllBanners,
  handleGetActiveBanners,
  handleUpdateBanner,
  handleDeleteBanner,
} = require("../controller/BannerController");

router
.post("/create", upload.single("image"), handleCreateBanner)
.get("/getAll", handleGetAllBanners)
.get("/getActive", handleGetActiveBanners)
.patch("/update/:id", upload.single("image"), handleUpdateBanner)
.delete("/delete/:id", handleDeleteBanner)

module.exports = router;
