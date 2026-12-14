import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Register a new user
export const registerUser = async (userData) => {
  const { name, email, password } = userData;

  // Check whether a user with this email already exists to prevent duplicate registrations.
  const existingUser = await User.findOne({ email });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // Create a new user document in MongoDB using Mongoose.
  const user = await User.create({
    name,
    email,
    password,
  });

  // Convert the Mongoose Document into a plain JavaScript object.
  // This allows us to modify the response without modifying the original Mongoose document.
  // We use toObject() to get a separate plain JavaScript object so we can safely customize the API response without modifying the original Mongoose Document.
  const safeUser = user.toObject();

  // Remove the password so sensitive information is never exposed in the API response.
  delete safeUser.password;

  return safeUser;
};

// Login a exisitng user
export const loginUser = async (credentials) => {
  const { email, password } = credentials;

  if (!email || !password) {
    const error = new Error("Email and password are required");
    error.statusCode = 400;
    throw error;
  }

  // Find user by email
  const normalizedEmail = email.trim().toLowerCase();

  const user = await User.findOne({
    email: normalizedEmail,
  });

  if (!user) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Compare entered password with stored hash
  const isMatch = await user.comparePassword(password);

  if (!isMatch) {
    const error = new Error("Invalid email or password");
    error.statusCode = 401;
    throw error;
  }

  // Generate JWT token
  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });

  // Exclude password from user response
  const safeUser = user.toObject();
  delete safeUser.password;

  return {
    user: safeUser,
    token,
  };
};
