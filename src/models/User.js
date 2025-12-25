import mongoose from "mongoose";
import { ADMIN, VOTER } from "../constants/roles.js";
import { EMAIL_REGEX } from "../constants/regex.js";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
  },
  address: {
    province: {
      type: String,
      required: [true, "Province is required"],
    },
    district: {
      type: String,
      required: [true, "District is required"],
    },
    localBody: {
      type: String,
      required: [true, "Local body is required"],
    },
    wardNumber: {
      type: Number,
      required: [true, "Ward number is required"],
    },
    tole: {
      type: String,
    },
  },
  dob: {
    type: Date,
    required: [true, "Date of birth is required"],
  },
  mobile: {
    type: Number,
    required: [true, "Mobile number is required"],
    unique: [true, "Mobile number must be unique"],
  },
  email: {
    type: String,
    required: [true, "Emai address is required"],
    validate: {
      validator: (val) => {
        return EMAIL_REGEX.test(val);
      },
      message: "Invalid email address",
    },
    unique: [true, "User already exists"],
  },
  citizenshipNumber: {
    type: String,
    required: [true, "Citizenship number is required"],
    unique: true,
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password length must be greater than 5."],
  },
  roles: {
    type: [String],
    default: VOTER,
    enum: [ADMIN, VOTER],
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isVoted: {
    type: Boolean,
    default: false,
  },
  profileImageUrl: String,
  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true,
  },
});

const User = mongoose.model("User", userSchema);
export default User;
