import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import UserSchema from "../models/user.js"; // your Mongoose model


export const signup = async (req, res) => {
  try {
    const { name, email, password, mobile, gender, age, accept } = req.body;

    // Check if user already exists
    const existingUser = await UserSchema.findOne({ email });
    if (existingUser) {
      return res
        .status(409)
        .json({ msg: "User already exists", success: false });
    }

    // Create new user
    const newUser = new UserSchema({
      name,
      email,
      password,
      mobile,
      gender,
      age,
      accept,
    });

    // Hash password
    newUser.password = await bcrypt.hash(password, 10);

    // Save user
    await newUser.save();

    // Generate JWT token
    const jwtToken = jwt.sign(
      { email: newUser.email, _id: newUser._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    // Respond with token and user info
    res.status(201).json({
      msg: "Account created and logged in successfully",
      success: true,
      jwtToken,
      email: newUser.email,
      name: newUser.name,
    });
  } catch (error) {
    return res.status(500).json({ msg: `Internal error: ${error}` });
  }
};

// ✅ Login Controller
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await UserSchema.findOne({ email });
    if (!user) {
      return res.status(403).json({ msg: "User not found", success: false });
    }

    // Compare password
    const isPassEql = await bcrypt.compare(password, user.password);
    if (!isPassEql) {
      return res
        .status(403)
        .json({ msg: "Email or password is wrong", success: false });
    }

    // Generate JWT
    const jwtToken = jwt.sign(
      { email: user.email, _id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );

    res.status(200).json({
      msg: "Logged in successfully",
      success: true,
      jwtToken,
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    return res.status(500).json({ msg: `Internal error: ${error}` });
  }
};

// ✅ Get User Info
export const userInfo = async (req, res) => {
  try {
    const user = await UserSchema.findById(req.userId).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User not found", success: false });
    }

    res.status(200).json({ success: true, data: user });

  } catch (error) {
    res.status(500).json({
      msg: "Error getting user info",
      success: false,
      error,
    });
  }
};
