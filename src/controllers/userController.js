import userService from "../services/userService.js";

const getUsers = async (req, res) => {
  try {
    const users = await userService.getUsers();

    res.status(200).json({ message: "Users fetched succesfully", users });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Fetching users failed." });
  }
};

const getUserById = async (req, res) => {
  const userId = req.params.id;

  try {
    if (!userId) return res.status(404).json({ message: "User id not found" });

    const user = await userService.getUserById(userId);

    res.status(200).json({ message: "User fetched successfully", user });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Fetching user failed." });
  }
};

const updateUser = async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const authUser = req.user;

  try {
    const user = await userService.updateUser(id, data, authUser);

    res.status(201).json({ message: "User update successfull", user });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Update failed." });
  }
};

const updateUserRoles = async (req, res) => {
  const data = req.body;
  const id = req.params.id;
  const authUser = req.user;

  try {
    const user = await userService.updateUserRoles(id, data, authUser);

    res.status(200).json({ message: "Role updated", user });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Update failed." });
  }
};

const updateProfileImage = async (req, res) => {
  const id = req.params.id;
  const file = req.file;
  const authUser = req.user;

  try {
    const updatedUser = await userService.updateProfilemage(id, file, authUser);

    res.status(201).json({ message: "Profile update successful", updatedUser });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json(error.message || "Profile update failed");
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
    await userService.deleteUser(userId);

    res
      .status(200)
      .json({ message: `User delete successful with id: ${userId}` });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json(error.message || "User delete failed");
  }
};

export default {
  getUsers,
  getUserById,
  deleteUser,
  updateUser,
  updateUserRoles,
  updateProfileImage,
};
