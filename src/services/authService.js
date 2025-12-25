import User from "../models/User.js";
import bcrypt from "bcryptjs";
import sendEmail from "../utils/email.js";
import config from "../config/config.js";
import EmailVerification from "../models/EmailVerification.js";
import ResetPassword from "../models/ResetPassword.js";

const login = async (data) => {
  const user = await User.findOne({ email: data.email });

  if (!user) throw { statusCode: 400, message: "User not found." };

  const isPasswordValid = bcrypt.compareSync(data.password, user.password);

  if (!isPasswordValid)
    throw { statusCode: 400, message: "Invalid username or password." };

  return {
    _id: user._id,
    name: user.name,
    address: user.address,
    email: user.email,
    phone: user.phone,
    roles: user.roles,
    profileImageUrl: user?.profileImageUrl,
  };
};

const register = async (data) => {
  const user = await User.findOne({ email: data.email });

  if (user) throw { statusCode: 400, message: "User already exists" };

  const hashedPassword = bcrypt.hashSync(data.password);

  const regUser = await User.create({
    name: data.name,
    address: {
      province: data.address.province,
      district: data.address.district,
      localBody: data.address.localBody,
      wardNumber: data.address.wardNumber,
      tole: data.address?.tole,
    },
    dob: data.dob,
    mobile: data.mobile,
    citizenshipNumber: data.citizenshipNumber,
    email: data.email,
    password: hashedPassword,
  });

  const verificationToken = crypto.randomUUID();

  await EmailVerification.create({
    userId: regUser._id,
    verificationToken,
  });

    await sendEmail(regUser.email, {
      subject: "Verify Your Email",
      body: `
        <!DOCTYPE html>
        <html>
          <body style="font-family:sans-serif;background:#f4f4f4;padding:20px;">
            <div style="max-width:500px;margin:auto;background:#fff;padding:20px;border-radius:8px;">
              <h2 style="color:#333;">Email Verification</h2>
              <p>Click the button below to verify your email.</p>
              <a href=${config.appUrl}/api/v1/auth/verify-email?verificationToken=${verificationToken}&userId=${regUser._id} style="display:inline-block;padding:10px 16px;background:#007bff;color:#fff;text-decoration:none;border-radius:5px;">Verify Email</a>
              <p style="font-size:12px;color:#666;margin-top:15px;">If you didn’t request this, ignore this email.</p>
            </div>
          </body>
        </html>
  `,
    });

  return {
    _id: regUser._id,
    name: regUser.name,
    address: regUser.address,
    email: regUser.email,
    phone: regUser.phone,
    roles: regUser.roles,
    profileImageUrl: regUser?.profileImageUrl,
  };
};

const verifyUser = async (userId, verificationToken) => {
  const data = await EmailVerification.findOne({
    userId,
    expiresAt: { $gt: new Date() },
  }).sort({ expiresAt: -1 });

  if (!data || data.verificationToken !== verificationToken)
    throw {
      statusCode: 400,
      message: "Invalid or expired verification token.",
    };

  if (data.isUsed)
    throw { statusCode: 500, message: "Token has already been used" };

  await User.findByIdAndUpdate(userId, { isVerified: true });

  await EmailVerification.findByIdAndUpdate(data._id, { isUsed: true });

  return;
};


const forgotPassword = async (email) => {
  const user = await User.findOne({ email });

  if (!user) return;

  const resetToken = crypto.randomUUID();

  await ResetPassword.create({
    userId: user._id,
    token: resetToken,
  });

  await sendEmail(email, {
    subject: "Reset Password Link",
    body: `
      <!DOCTYPE html>
      <html>
        <body style="font-family:sans-serif;background:#f4f4f4;padding:20px;">
          <div style="max-width:500px;margin:auto;background:#fff;padding:20px;border-radius:8px;">
            <h2 style="color:#333;">Password Reset</h2>
            <p>Click the button below to reset your password.</p>
            <a href=${config.appUrl}/api/v1/auth/reset-password?resetToken=${resetToken}&userId=${user._id} style="display:inline-block;padding:10px 16px;background:#007bff;color:#fff;text-decoration:none;border-radius:5px;">Reset Password</a>
            <p style="font-size:12px;color:#666;margin-top:15px;">If you didn’t request this, ignore this email.</p>
          </div>
        </body>
      </html>
`,
  });

  return;
};

const resetPassword = async (userId, resetToken, newPassword) => {
  const data = await ResetPassword.findOne({
    userId,
    expiresAt: { $gt: Date.now() },
  }).sort({ expiresAt: -1 });

  if (!data || data.token !== resetToken)
    throw { statusCode: 404, message: "Invalid or expired token" };

  if (data.isUsed) {
    throw { statusCode: 500, message: "Token has already been used" };
  }

  const hashedPassword = bcrypt.hashSync(newPassword);

  await User.findByIdAndUpdate(userId, { password: hashedPassword });
  await ResetPassword.findByIdAndUpdate(data._id, { isUsed: true });

  return;
};

export default { login, register, verifyUser, forgotPassword, resetPassword };
