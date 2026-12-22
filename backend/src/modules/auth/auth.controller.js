import { loginUser, registerCompany } from "./auth.service.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  try {
    const { token, user } = await registerCompany(req.body);

    res.cookie("token", token, {
      httpOnly: true,
    });

    res.status(201).json({
      success: true,
      message: "Company registered successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { token, user } = await loginUser(req.body);
    res.cookie("token", token, {
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: "Logged in successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};
