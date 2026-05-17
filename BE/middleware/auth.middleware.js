import { sendError } from "../utils/sendError.js";
import User from "../models/userModel.js";
import { generateAccessToken, verifyToken } from "../services/authServices.js";

export const authenticate = async (req, res, next) => {
  try {
    const { accessToken, refreshToken } = req.cookies;

    if (!accessToken && !refreshToken) {
      return sendError(res, 401, "Session expired!!");
    }

    if (accessToken) {
      try {
        const decodedToken = verifyToken(accessToken, process.env.JWT_SECRET);

        const user = await User.findOne(
          { _id: decodedToken?.id },
          { password: 0, refreshToken: 0 },
        );

        if (!user) {
          return sendError(res, 401, "User doesn't exists");
        }

        req.user = user;

        return next();
      } catch (error) {
        console.log(error);
        if (error.name === "JsonWebTokenError") {
          return sendError(res, 401, error?.message);
        }
      }
    }

    if (refreshToken) {
      try {
        const decodedToken = verifyToken(refreshToken, process.env.JWT_SECRET);

        const user = await User.findOne(
          { _id: decodedToken?.id },
          { password: 0 },
        );

        if (!user) {
          return sendError(res, 401, "User doesn't exists");
        }

        console.log("compare ", refreshToken);
        console.log("compare ", user?.refreshToken);

        if (!user?.refreshToken || refreshToken !== user.refreshToken) {
          return sendError(res, 401, "Invalid or expired refresh Token");
        }

        const accessToken = generateAccessToken(user._id);

        const cookieOptions = {
          httpOnly: true,
          secure: false,
          sameSite: "strict",
        };

        res.cookie("accessToken", accessToken, {
          ...cookieOptions,
          maxAge: 15 * 60 * 1000,
        });

        const userObj = user.toObject();
        delete userObj.refreshToken;

        req.user = userObj;

        return next();
      } catch (error) {
        console.log(error);
        return sendError(res, 400, error?.message);
      }
    }
  } catch (error) {
    console.log(error);
    return sendError(res, 400, "User doesn't exists");
  }
};
