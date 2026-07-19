import User from '../models/User.js';
import { generateToken } from '../utils/generateToken.js';
// register user
export const registerUser = async (req, resp) => {

    const { username, email, password } = req.body;
    try {
        if (!username || !email || !password) {
            return resp.status(400).json({ message: "please fill the form" })
        }
        const userExist = await User.findOne({ email });

        if (userExist) {
            return resp.status(400).json({ message: "user already exist" })
        }
        const user = await User.create({ username, email, password });
        const token = generateToken(user._id);
        resp.status(201).json({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token
        })

    } catch (error) {
        resp.status(500).json({ message: error.message })
    }

}

// login

export const loginUser = async (req, resp) => {
    const { email, password } = req.body;

    try {
        if (!email || !password) {
            return resp.status(400).json({
                message: "Please fill the form"
            });
        }

        const user = await User.findOne({ email });

        if (!user || !(await user.matchPassword(password))) {
            return resp.status(400).json({
                message: "Invalid Credentials"
            });
        }
         const token = generateToken(user._id);
        resp.status(200).json({
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            token
        });

    } catch (error) {
        resp.status(500).json({
            message: error.message
        });
    }
};

// me 

export const userData = async (req,resp) => {
    resp.status(200).json(req.user);
}

// Get All Users (Admin)

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");

    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Single User

export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete User

export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Update User Role

export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};