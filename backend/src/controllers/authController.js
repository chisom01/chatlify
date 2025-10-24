import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import {ENV} from '../lib/env.js'
import { generateToken } from "../lib/utils.js";
import { sendWelcomeEmail } from "../emails/emailHandlers.js";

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
        return res.status(400).json({msg: "Invalid email format"})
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

   generateToken(newUser._id, res);
       const savedUser =  await newUser.save();

        res.status(201).json({
            _id: newUser._id,
            fullName: newUser.fullName,
            email: newUser.email,
            profilePic: newUser.profilePic,
        })

        try {
            await sendWelcomeEmail(savedUser.email, savedUser.fullName, ENV.CLIENT_URL)
        } catch (err) {
            console.error('Failed to send welcome email:', err)
       }
  } catch (error) {
    console.log("Error in signup controller: ", error);
    res.status(500).json({ msg: "Internal server error" });
  }
};
