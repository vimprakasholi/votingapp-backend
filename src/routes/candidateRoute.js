import express from "express";
import candidateController from "../controllers/candidateController.js";
import { ADMIN } from "../constants/roles.js";
import roleBasedAuth from "../middlewares/roleBasedAuth.js";

const router = express.Router();

router.get("/", candidateController.getAllCandidates);
router.get("/:id", candidateController.getCandidateById);
router.delete(
  "/:id",
  roleBasedAuth(ADMIN),
  candidateController.deleteCandidate
);
router.post("/", roleBasedAuth(ADMIN), candidateController.createCandidate);
router.post("/:id/vote", candidateController.voteCandidate);
router.put("/:id", roleBasedAuth(ADMIN), candidateController.updateCandidate);

export default router;
