import User from "../models/userModel.js";
import { compare } from "bcrypt";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const jwt_key = process.env.JWT_KEY;
const maxTime = 3 * 24 * 60 * 60 * 1000;

const signUp = async (req, res, next) => {

    try {

        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Email and Password are Required" });
        }

        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User Already Exists" });
        }

        const newUser = await User.create({ email: email, password: password });
        if (!newUser) {
            return res.status(400).json({ success: false, message: "User Not Created" });
        }
        return res.status(201).json({ success: true, message: "User Created Successfully" });

    } catch (error) {
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }

}

const signIn = async (req, res, next) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ success: false, message: "Email and Password are Required" });
    }

    const existingUser = await User.findOne({ email: email });
    if (!existingUser) {
        return res.status(404).json({ success: false, message: "User Not Found" });
    }

    const check = await compare(password, existingUser?.password);
    if (!check) {
        return res.status(400).json({ success: false, message: "Password is Incorrect" });
    }
    const token = jwt.sign({
        email: existingUser.email,
        firtName: existingUser.firstName,
        lastName: existingUser.lastName,
        image: existingUser.image,
        color: existingUser.color,
        profileSetup: existingUser.profileSetup,
    }, jwt_key, {
        expiresIn: maxTime,
    });
    // res.cookie("token", token, {
    //     httpOnly: true,
    //     maxAge: maxTime,
    //     sameSite: "none",
    //     secure: process.env.NODE_ENV == "production" ? true : false,
    // });

    return res.cookie("token", token, {
        httpOnly: true,
        maxAge: maxTime,
    }).status(200).json({ success: true, message: "Signed In Successfully", profileSetup: existingUser?.profileSetup });
}

const signOut = async (req, res, next) => {
    const { userId } = req.body;

    const user = await User.findById(userId).select("-password");
    if (!user) {
        return res.status(404).json({ success: false, message: "Unauthorized User" });
    }
    res.clearCookie("token");
    console.log('res.cookies:', req.cookies);

    return res.status(200).json({ success: true, message: "Log Out Successfully" });
}

const getToken = async (req, res, next) => {
    const token = await req.cookies?.token;
    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized User" });
    }
    const decodedData = jwt.verify(token, jwt_key);
    if (!decodedData) {
        return res.status(401).json({ success: false, message: "Unauthorized Token" });
    }
    return res.status(200).json({ success: true, decodedData });
}

const verifyToken = async (req, res, next) => {
    const token = await req.cookies?.token;
    if (!token) {
        return res.status(401).json({ success: false, message: "Unauthorized User" });
    }
    const decodedData = jwt.verify(token, jwt_key);
    if (!decodedData) {
        return res.status(401).json({ success: false, message: "Unauthorized Token" });
    }
    const email = decodedData?.email;
    if (!email) {
        return res.status(400).json({ success: false, message: "User Not Registered" });
    }
    const user = await User.findOne({
        email: email,
    });
    if (!user) {
        return res.status(400).json({ success: false, message: "Unauthorized User" });
    }
    req.userId = user.id;

    next();
}

const getUserData = async (req, res, next) => {
    const userId = req.userId;
    console.log('userId: ', userId);
    if (!userId) {
        return res.status(400).json({ success: false, message: "User Id not Found" });
    };

    const user = await User.findById(userId).select("-password");
    console.log('user: ', user);
    if (!user) {
        return res.status(400).json({ success: false, message: "Unauthorized" });
    }
    return res.status(200).json({ success: true, user });
}

export { signUp, signIn, getToken, verifyToken, getUserData, signOut };