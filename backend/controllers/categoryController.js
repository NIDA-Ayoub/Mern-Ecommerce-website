import Category from "../models/Category.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

// Create Category
export const createCategory = async (req, resp) => {
  try {
    const { title, description } = req.body;

    // Check image
    if (!req.file) {
      return resp.status(400).json({
        message: "Please select an image",
      });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "ecommerce-categories",
    });

    // Delete local image
    fs.unlinkSync(req.file.path);

    const image = result.secure_url;

    // Validation
    if (!title || !description) {
      return resp.status(400).json({
        message: "Please fill all fields",
      });
    }

    // Duplicate check
    const categoryExist = await Category.findOne({ title });

    if (categoryExist) {
      return resp.status(400).json({
        message: "Category already exists",
      });
    }

    // Save category
    const category = await Category.create({
      title,
      description,
      image,
    });

    return resp.status(201).json(category);

  } catch (error) {
    console.error(error);

    return resp.status(500).json({
      message: error.message,
    });
  }
};

// Get All Categories
export const getAllCategories = async (req, resp) => {
  try {
    const categories = await Category.find();

    resp.status(200).json(categories);
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
};

// Get Category By Id
export const getCategoryById = async (req, resp) => {
  const { id } = req.params;

  try {
    const category = await Category.findById(id);

    if (!category) {
      return resp.status(404).json({
        message: "Category not found",
      });
    }

    resp.status(200).json(category);
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
};

// Update Category
export const updateCategory = async (req, resp) => {
  const { id } = req.params;

  try {
    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedCategory) {
      return resp.status(404).json({
        message: "Category not found",
      });
    }

    resp.status(200).json(updatedCategory);
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
};

// Delete Category
export const deleteCategory = async (req, resp) => {
  const { id } = req.params;

  try {
    const deletedCategory = await Category.findByIdAndDelete(id);

    if (!deletedCategory) {
      return resp.status(404).json({
        message: "Category not found",
      });
    }

    resp.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    resp.status(500).json({
      message: error.message,
    });
  }
};