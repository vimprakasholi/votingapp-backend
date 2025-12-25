import authService from "../services/authService.js";
import { createJWT } from "../utils/jwt.js";

const login = async (req, res) => {
  const input = req.body;

  try {
    if (!input) {
      return res.status(400).send("Required fields are missing");
    }

    if (!input.email) {
      return res.status(400).send("Email is required");
    }

    if (!input.password) {
      return res.status(400).send("Password is required");
    }

    const user = await authService.login(input);

    const authToken = createJWT(user);

    res.cookie("authToken", authToken, { maxAge: 86400 * 1000 });

    res.status(201).json({ message: "Login successful", ...user, authToken });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .send(error.message || "Internal Server Error");
  }
};

const register = async (req, res) => {
  const data = req.body;
  try {
    if (!data) res.status(400).json({ message: "Required fields are missing" });

    if (!data.name) res.status(400).json({ message: "Name is required" });

    if (!data.dob)
      res.status(400).json({ message: "Date of birth is required" });

    if (!data.address.province)
      res.status(400).json({ message: "Address province is required" });
    if (!data.address.district)
      res.status(400).json({ message: "Address district is required" });
    if (!data.address.localBody)
      res.status(400).json({ message: "Address local body is required" });
    if (!data.address.wardNumber)
      res.status(400).json({ message: "Address ward number is required" });

    if (!data.mobile)
      res.status(400).json({ message: "Mobile number is required" });

    if (!data.email)
      res.status(400).json({ message: "Email address is required" });

    if (!data.citizenshipNumber)
      res.status(400).json({ message: "Citizenship number is required" });

    if (!data.password)
      res.status(400).json({ message: "Password is required" });

    if (!data.confirmPassword)
      res.status(400).json({ message: "Confirm password is required" });

    if (data.password !== data.confirmPassword)
      res.status(400).json({ message: "Passwords do not match" });

    const user = await authService.register(data);

    const authToken = await createJWT(user);

    res.cookie("authToken", authToken, { maxAge: 86400 * 1000 });

    res
      .status(201)
      .json({ message: "User registration successfull", user, authToken });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

const verifyUser = async (req, res) => {
  const { userId, verificationToken } = req.query;

  try {
    if ((!userId, !verificationToken))
      return res.status(400).json({ message: "Invalid verification link." });

    await authService.verifyUser(userId, verificationToken);

    res.status(200).json({ message: "Email verified successfully." });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

const forgotPassword = async (req, res) => {
  const input = req.body;

  try {
    if (!input)
      return res.status(400).json({ message: "Email address is required" });

    const data = await authService.forgotPassword(input.email);

    res
      .status(201)
      .json({ message: "Reset password link sent successfully", data });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

const resetPassword = async (req, res) => {
  const input = req.body;
  const query = req.query;

  try {
    if ((!query.userId, !query.resetToken)) {
      return res.status(400).send("User ID and reset token are required");
    }
    if (!input.password) {
      return res.status(400).send("Password is required");
    }

    if (!input.confirmPassword) {
      return res.status(400).send("Confirm password is required");
    }

    if (input.password !== input.confirmPassword) {
      return res.status(400).send("Passwords do not match");
    }

    const data = await authService.resetPassword(
      query.userId,
      query.resetToken,
      input.password
    );

    res.status(201).json({ message: "Password reset successful", data });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

const logout = async (req, res) => {
  try {
    await res.clearCookie("authToken");

    res.status(200).json({ message: "Logged out successfully" });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Internal Server Error" });
  }
};

export default {
  login,
  register,
  verifyUser,
  forgotPassword,
  resetPassword,
  logout,
};
