import User from "../models/userModel.js";
import { sendError } from "../utils/sendError.js";
import bcrypt from "bcrypt";
import { sendResponse } from "../utils/sendResponse.js";
import { generateAccessRefreshToken } from "../services/authServices.js";

export const registerUser = async (req, res) => {
  try {
    const { userName, email, password, phoneNumber, role } = req.body;

    if (!userName || !email || !password || !phoneNumber) {
      return sendError(res, 400, "Please fill all required fields");
    }

    const isuserExists = await User.findOne({
      $or: [{ email }, { userName }, { phoneNumber }],
    });

    if (isuserExists) {
      return sendError(res, 400, "Username or Email already exists");
    }

    const hashPass = await bcrypt.hash(password, 10);

    const user = await User.create({
      userName,
      email,
      password: hashPass,
      phoneNumber,
      role,
    });

    const { accessToken, refreshToken } = generateAccessRefreshToken(user._id);

    user.refreshToken = refreshToken;
    await user.save();

    const cookieOptions = {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    };

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const userObj = user.toObject();
    delete userObj.password;
    delete userObj.refreshToken;

    return sendResponse(res, 201, userObj, "Registerd successfully");
  } catch (error) {
    console.log(error);
    return sendError(res, 500, "Internal Server error");
  }
};

export const loginUser = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (!identifier || !password) {
      return sendError(res, 400, "Please fill all required fields");
    }

    const user = await User.findOne({
      $or: [{ userName: identifier }, { email: identifier }],
    });

    if (!user) {
      return sendError(res, 400, "User not found");
    }

    const verified = await bcrypt.compare(password, user.password);

    if (!verified) {
      return sendError(res, 400, "Invalid userName or Passsword");
    }

    const { accessToken, refreshToken } = generateAccessRefreshToken(user._id);

    await User.findByIdAndUpdate(user._id, { refreshToken });

    const cookieOptions = {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    };

    res.cookie("accessToken", accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const userObj = user.toObject();
    delete userObj.password;
    delete userObj.refreshToken;

    return sendResponse(res, 200, userObj, "Login successfully");
  } catch (error) {
    console.log(error);

    return sendError(res, 500, "Internal Server error");
  }
};

export const logoutUser = async (req, res) => {
  try {
    const userId = req.user?._id;

    if (!userId) {
      return sendError(res, 401, "Unauthorized");
    }

    await User.findByIdAndUpdate(userId, {
      $unset: { refreshToken: 1 },
    });

    const cookieOptions = {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    };

    res.clearCookie("accessToken", cookieOptions);
    res.clearCookie("refreshToken", cookieOptions);

    return sendResponse(res, 200, null, "Logged out successfully");
  } catch (error) {
    console.log(error);
    return sendError(res, 500, "Internal Server error");
  }
};
