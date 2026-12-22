
const BannerModel = require("../model/BannerModel");
const cloudinary = require("../service/cloudinary");
const streamifier = require("streamifier");

const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "shopkart/banners" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );

    streamifier.createReadStream(buffer).pipe(stream);
  });
};

const handleCreateBanner = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Banner image is required",
      });
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);

    const banner = await BannerModel.create({
      ...req.body,
      image: uploadResult.secure_url,
      imagePublicId: uploadResult.public_id,
    });

    return res.status(201).json({
      success: true,
      message: "Banner created successfully",
      banner,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const handleGetAllBanners = async (req, res) => {
  try {
    const banners = await BannerModel.find().sort({ order: 1 });

    return res.status(200).json({
      success: true,
      banners,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const handleGetActiveBanners = async (req, res) => {
  try {
    const banners = await BannerModel.find({ isActive: true }).sort({
      order: 1,
    });

    return res.status(200).json({
      success: true,
      banners,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const handleUpdateBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const banner = await BannerModel.findById(id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }

    if (req.file) {
      if (banner.imagePublicId) {
        await cloudinary.uploader.destroy(banner.imagePublicId);
      }

      const uploadResult = await uploadToCloudinary(req.file.buffer);

      banner.image = uploadResult.secure_url;
      banner.imagePublicId = uploadResult.public_id;
    }

    Object.keys(req.body).forEach((key) => {
      banner[key] = req.body[key];
    });

    await banner.save();

    return res.status(200).json({
      success: true,
      message: "Banner updated successfully",
      banner,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const handleDeleteBanner = async (req, res) => {
  try {
    const { id } = req.params;

    const banner = await BannerModel.findById(id);

    if (!banner) {
      return res.status(404).json({
        success: false,
        message: "Banner not found",
      });
    }

    if (banner.imagePublicId) {
      await cloudinary.uploader.destroy(banner.imagePublicId);
    }

    await banner.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Banner deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  handleCreateBanner,
  handleGetAllBanners,
  handleGetActiveBanners,
  handleUpdateBanner,
  handleDeleteBanner,
};
