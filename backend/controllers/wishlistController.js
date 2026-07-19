import Wishlist from "../models/Wishlist.js";

// Add To Wishlist
export const addToWishlist = async (req, res) => {
  const { product } = req.body;

  try {
    if (!product) {
      return res.status(400).json({
        message: "Product is required",
      });
    }

    const wishlistItem = await Wishlist.findOne({
      user: req.user._id,
      product,
    });

    if (wishlistItem) {
      return res.status(400).json({
        message: "Product already in wishlist",
      });
    }

    const newWishlist = await Wishlist.create({
      user: req.user._id,
      product,
    });

    res.status(201).json(newWishlist);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Wishlist
export const getWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      user: req.user._id,
    }).populate("product");

    res.status(200).json(wishlist);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Remove From Wishlist
export const removeFromWishlist = async (req, res) => {
  const { id } = req.params;

  try {
    const wishlistItem = await Wishlist.findByIdAndDelete(id);

    if (!wishlistItem) {
      return res.status(404).json({
        message: "Wishlist item not found",
      });
    }

    res.status(200).json({
      message: "Product removed from wishlist",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Clear Wishlist
export const clearWishlist = async (req, res) => {
  try {
    await Wishlist.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      message: "Wishlist cleared successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};