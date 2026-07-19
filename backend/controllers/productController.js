import Product from "../models/Product.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

//create product

export const createProduct = async (req, resp) => {
    try {
        const { title, description, price, category, stock } = req.body;
        console.log(req.body);
        console.log(req.file);

        // Check if image exists
        if (!req.file) {
            return resp.status(400).json({
                message: "Please select an image",
            });
        }

        // Upload image to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path, {
            folder: "ecommerce-products",
        });

        // Delete temporary file from uploads folder
        fs.unlinkSync(req.file.path);

        const image = result.secure_url;

        // Validate fields
        if (
            !title ||
            !description ||
            price == null ||
            !category ||
            stock == null
        ) {
            return resp.status(400).json({
                message: "Please fill all required fields",
            });
        }

        // Check duplicate product
        const productExist = await Product.findOne({
            title,
            category,
        });

        if (productExist) {
            return resp.status(400).json({
                message: "Product already exists",
            });
        }

        // Create product
        const product = await Product.create({
            title,
            description,
            price,
            category,
            image,
            stock,
        });

        return resp.status(201).json(product);

    } catch (error) {
        console.error(error);

        return resp.status(500).json({
            message: error.message,
        });
    }
};

// get all product

export const getAllProducts = async (req, resp) => {
    try {
       const products = await Product.find().populate("category");
        resp.status(200).json(products);

    } catch (error) {
        resp.status(500).json({ message: error.message })
    }

}



// Get Product By Id

export const getProductById = async (req, resp) => {
    const { id } = req.params;

    try {
       const product = await Product.findById(id).populate("category");

        if (!product) {
            return resp.status(404).json({
                message: "Product not found",
            });
        }

        resp.status(200).json(product);
    } catch (error) {
        resp.status(500).json({
            message: error.message,
        });
    }
};



// Update Product

export const updateProduct = async (req, resp) => {
  const { id } = req.params;
  const { title, description, price, category, stock } = req.body;

  try {
    const product = await Product.findById(id);

    if (!product) {
      return resp.status(404).json({
        message: "Product not found",
      });
    }

    // Purani image rakho
    let image = product.image;

    // Agar new image upload hui hai
    if (req.file) {
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "ecommerce-products",
      });

      image = result.secure_url;

      // Local uploads folder se delete kar do
      fs.unlinkSync(req.file.path);
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        title,
        description,
        price,
        category,
        stock,
        image,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    return resp.status(200).json(updatedProduct);

  } catch (error) {
    console.error(error);

    return resp.status(500).json({
      message: error.message,
    });
  }
};

// delete product 

// Delete Product

export const deleteProduct = async (req, resp) => {
    const { id } = req.params;

    try {
        const deletedProduct = await Product.findByIdAndDelete(id);

        if (!deletedProduct) {
            return resp.status(404).json({
                message: "Product not found",
            });
        }

        resp.status(200).json({
            message: "Product deleted successfully",
        });

    } catch (error) {
        resp.status(500).json({
            message: error.message,
        });
    }
};

export const getProductsByCategory = async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.id,
    }).populate("category");

    res.status(200).json(products);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};