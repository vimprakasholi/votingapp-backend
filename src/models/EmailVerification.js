import mongoose from "mongoose";

const emailVerificationSchema = new mongoose.Schema({
  verificationToken: {
    type: String,
    required: [true, "Verification code is required"],
  },
  isUsed: {
    type: Boolean,
    default: false,
  },
  expiresAt: {
    type: Date,
    default: () => Date.now() + 3600000,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User Id is required"],
  },
});

const EmailVerification = mongoose.model(
  "EmailVerification",
  emailVerificationSchema
);

export default EmailVerification;
