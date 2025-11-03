import User from "../model/userModel.js";
import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";
import { ENV } from "../lib/env.js";
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";
import cloudinary from '../lib/cloudinary.js'

export const signup = async (req, res) => {
  const { fullName, email, password, profilePic } = req.body;

  try {
    if (!fullName || !email || !password) {
      return res.status(400).json({ msg: "All fields are required" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ msg: "password must be at least 6 characters" });
    }
    // check if email is valid regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ msg: "Invalid email format" });
    }

    const user = await User.findOne({ email });
    if (user) {
      res.status(409).json({ msg: "User already exists" });
    }
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      fullName,
      email,
      password: hashedPassword,
      profilePic,
    });

    const savedUser = await newUser.save();
    generateToken(savedUser._id, res);
    res.status(201).json({
      _id: newUser._id,
      fullName: newUser.fullName,
      email: newUser.email,
      profilePic: newUser.profilePic,
    });

    try {
      await sendWelcomeEmail(
        savedUser.email,
        savedUser.fullName,
        ENV.CLIENT_URL
      );
    } catch (err) {
      console.error("Failed to send welcome email:", err);
    }
  } catch (error) {
    console.log("Error in signup controller: ", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
   if (!email || !password) {
   return res.status(400).json({ msg: "Email and password are required" });
 }

 
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ msg: "Invalid credentials" });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect)
      return res.status(400).json({ msg: "Invalid credentials" });
   

try {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    }); // Replace 'secret' with a real secret
    // res.status(200).json({ token });
    res.cookie("jwt", token, {
      // Set the token in a cookie
      httpOnly: true, // Make the cookie accessible only by the web server
      // sameSite: 'None', //  Allow cross-site cookies (for development, be cautious in production)
      // secure: true,   //  Ensure the cookie is only sent over HTTPS (for production)
      path: "/", //  Set the cookie path to be accessible across the entire site
      // expires: Date.now().setHours(1)
    });
    res.status(200).json({ token });
    } catch (error) {
    console.error("Error in login controller:", error);
    res.status(500).json({ msg: "internal server error" });
  }
    // generateToken(user._id, res);
    // res.status(200).json({
    //   _id: user._id,
    //   fullName: user.fullName,
    //   email: user.email,
    //   profilePic: user.profilePic,
    // });
 };
//  


export const logout = (_, res) => {
  res.cookie("jwt", "", { maxAge: 0 });
  res.status(200).json({ msg: "logged out successfully" });
};


export const updateProfile = async(req, res) => {
  try {
    const {profilePic} = req.body;
    if(!profilePic) return res.status(400).json({msg: 'Profile pic is required'})

      const userId = req.user.id

     const uploadResponse = await cloudinary.uploader.upload(profilePic);
     const updatedUser = await User.findByIdAndUpdate(
      userId, 
      {profilePic: uploadResponse.secure_url}, 
      {new: true}
    );

    res.status(200).json(updatedUser)
  } catch (error) {
    res.status(500).json({msg: 'Internal server error'})
  }
}