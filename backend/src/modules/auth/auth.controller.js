import { getCurrentUser, loginUser, registerCompany } from "./auth.service.js";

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

export const getMe = async (req, res, next) => {
  try {
    const user  = await getCurrentUser(req.user.id);

    res.status(200).json({
      success: true,
      message: "User Found",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

// LOGOUT

export const logout = (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
  });

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};