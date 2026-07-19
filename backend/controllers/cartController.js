import Cart from "../models/Cart.js";

// Add To Cart
export const addToCart = async (req, res) => {
  const { product, quantity } = req.body;

  try {
    if (!product) {
      return res.status(400).json({
        message: "Product is required",
      });
    }

    const cartItem = await Cart.findOne({
      user: req.user._id,
      product,
    });

    if (cartItem) {
      cartItem.quantity += quantity || 1;
      await cartItem.save();

      return res.status(200).json(cartItem);
    }

    const newItem = await Cart.create({
      user: req.user._id,
      product,
      quantity: quantity || 1,
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Cart
export const getCart = async (req, res) => {
  try {
    const cart = await Cart.find({
      user: req.user._id,
    }).populate("product");

    res.status(200).json(cart);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update Cart Quantity
export const updateCartQuantity = async (req, res) => {
  const { id } = req.params;
  const { quantity } = req.body;

  try {
    const cartItem = await Cart.findById(id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    cartItem.quantity = quantity;

    await cartItem.save();

    res.status(200).json(cartItem);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Remove From Cart
export const removeFromCart = async (req, res) => {
  const { id } = req.params;

  try {
    const cartItem = await Cart.findByIdAndDelete(id);

    if (!cartItem) {
      return res.status(404).json({
        message: "Cart item not found",
      });
    }

    res.status(200).json({
      message: "Product removed from cart",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Clear Cart
export const clearCart = async (req, res) => {
  try {
    await Cart.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      message: "Cart cleared successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};