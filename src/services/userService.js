import { ADMIN } from "../constants/roles.js";
import User from "../models/User.js";
import uploadFile from "../utils/file.js";

const getUsers = async () => await User.find().select("-password");

const getUserById = async (userId) => {
  const user = await User.findById(userId).select("-password");

  if (!user) throw { statusCode: 404, message: "User not found!" };

  return user;
};

const updateUser = async (id, data, authUser) => {
  const user = await User.findById(id);

  if (user._id != authUser._id && !authUser.roles.includes(ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    id,
    {
      name: data?.name,
      address: {
        province: data.address?.province,
        district: data.address?.district,
        localBody: data.address?.localBody,
        wardNumber: data.address?.wardNumber,
        tole: data.address?.tole,
      },
      mobile: data?.mobile,
    },
    { new: true }
  ).select("-password");

  return updatedUser;
};

const updateUserRoles = async (id, data, authUser) => {
  if (!authUser.roles.includes(ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }

  const updatedUser = await User.findByIdAndUpdate(
    id,
    {
      roles: data.roles,
    },
    { new: true }
  ).select("-password");

  return updatedUser;
};

const updateProfilemage = async (id, file, authUser) => {
  const user = await User.findById(id);

  if (user._id != authUser._id && !authUser.roles.includes(ADMIN)) {
    throw {
      statusCode: 403,
      message: "Access denied",
    };
  }

  const uploadedFiles = await uploadFile([file]);

  const updatedUser = await User.findByIdAndUpdate(
    id,
    { profileImageUrl: uploadedFiles[0]?.url },
    { new: true }
  ).select("-password");

  return updatedUser;
};

const deleteUser = async (userId) => await User.findByIdAndDelete(userId);

export default {
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  updateUserRoles,
  updateProfilemage,
};
