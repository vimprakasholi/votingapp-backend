import express from "express";
import userController from "../controllers/userController.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";
import { ADMIN } from "../constants/roles.js";

const router = express.Router();

router.get("/", roleBasedAuth(ADMIN), userController.getUsers);
router.get("/:id", userController.getUserById);
router.put("/:id", userController.updateUser);
router.patch(
  "/:id/roles",
  roleBasedAuth(ADMIN),
  userController.updateUserRoles
);
router.patch("/:id/update-profile", userController.updateProfileImage);
router.delete("/:id", roleBasedAuth(ADMIN), userController.deleteUser);

export default router;
