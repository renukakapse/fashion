import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// ==========================================
// CREATE USER / REGISTER
// ==========================================

export const createUser = async (req, res) => {
  try {
    const {
      Username,
      username,
      name,
      email,
      phone,
      password,
      gender,
      address,
      city,
      state,
      pincode,
      profileImage,
    } = req.body;

    const finalUsername = Username || username || name;

    if (!finalUsername || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username, email and password are required",
      });
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      Username: finalUsername,
      email: email.toLowerCase(),
      phone: phone || "",
      password: hashedPassword,
      gender: gender || "",
      address: address || "",
      city: city || "",
      state: state || "",
      pincode: pincode || "",
      profileImage: profileImage || "",
    });

    const userResponse = newUser.toObject();

    delete userResponse.password;

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userResponse,
    });
  } catch (error) {
    console.error("CREATE USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "User registration failed",
      error: error.message,
    });
  }
};


// ==========================================
// LOGIN
// ==========================================

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required",
      });
    }

    const foundUser = await User.findOne({
      email: email.toLowerCase(),
    });

    if (!foundUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      foundUser.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        userId: foundUser._id,
        email: foundUser.email,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "7d",
      }
    );

    const userResponse = foundUser.toObject();

    delete userResponse.password;

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: userResponse,
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Login failed",
      error: error.message,
    });
  }
};


// ==========================================
// LOGOUT
// ==========================================

export const logoutUser = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    console.error("LOGOUT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Logout failed",
      error: error.message,
    });
  }
};


// ==========================================
// GET ALL USERS
// ==========================================

export const getallUser = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("GET ALL USERS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch users",
      error: error.message,
    });
  }
};


// ==========================================
// GET USER BY ID
// ==========================================

export const getUserId = async (req, res) => {
  try {
    const { id } = req.params;

    const foundUser = await User.findById(id)
      .select("-password");

    if (!foundUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: foundUser,
    });
  } catch (error) {
    console.error("GET USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch user",
      error: error.message,
    });
  }
};


// ==========================================
// UPDATE USER
// ==========================================

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      Username,
      username,
      name,
      email,
      phone,
      gender,
      address,
      city,
      state,
      pincode,
      profileImage,
    } = req.body;

    const updateData = {};

    if (Username || username || name) {
      updateData.Username = Username || username || name;
    }

    if (email) {
      updateData.email = email.toLowerCase();
    }

    if (phone !== undefined) {
      updateData.phone = phone;
    }

    if (gender !== undefined) {
      updateData.gender = gender;
    }

    if (address !== undefined) {
      updateData.address = address;
    }

    if (city !== undefined) {
      updateData.city = city;
    }

    if (state !== undefined) {
      updateData.state = state;
    }

    if (pincode !== undefined) {
      updateData.pincode = pincode;
    }

    if (profileImage !== undefined) {
      updateData.profileImage = profileImage;
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("UPDATE USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update user",
      error: error.message,
    });
  }
};


// ==========================================
// DELETE USER
// ==========================================

export const deleteuser = async (req, res) => {
  try {
    const { id } = req.params;

    const foundUser = await User.findById(id);

    if (!foundUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    await User.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("DELETE USER ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};


// ==========================================
// PROFILE
// ==========================================

export const profile = async (req, res) => {
  try {
    const userId =
      req.user?.userId ||
      req.user?.id ||
      req.user?._id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const foundUser = await User.findById(userId)
      .select("-password");

    if (!foundUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: foundUser,
    });
  } catch (error) {
    console.error("PROFILE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get profile",
      error: error.message,
    });
  }
};