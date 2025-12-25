import { ADMIN } from "../constants/roles.js";
import Candidate from "../models/Candidate.js";
import User from "../models/User.js";
import uploadFile from "../utils/file.js";

const getAllCandidates = async () => await Candidate.find();

const getCandidateById = async (id) => {
  const candidate = await Candidate.findById(id);

  if (!candidate) throw { statusCode: 404, message: "Candidate not found" };

  return candidate;
};

const createCandidate = async (file, data) => {
  const uploadedFiles = await uploadFile([file]);

  return await Candidate.create({
    ...data,
    profileImageUrl: uploadedFiles[0]?.url,
  });
};

const updateCandidate = async (id, data) => {
  const candidate = getCandidateById(id);

  return await Candidate.findByIdAndUpdate(id, data, {
    new: true,
  });
};

const voteCandidate = async (userId, candidateId) => {
  const candidate = await getCandidateById(candidateId);
  const user = await User.findById(userId);

  if (!user) throw { statusCode: 404, message: "User not found" };

  if (user.roles.includes(ADMIN))
    throw { statusCode: 403, message: "Admin can't vote" };

  if (!user.isVerified) throw { statusCode: 400, message: "User not verified" };

  if (user.isVoted)
    throw { statusCode: 400, message: "You have already voted" };

  candidate.votes.push({ user: userId });
  candidate.voteCount += 1;

  const votedCandidate = candidate.save();

  await User.findByIdAndUpdate(userId, { isVoted: true });

  return votedCandidate;
};

const deleteCandidate = async (id) => await Candidate.findByIdAndDelete(id);

export default {
  createCandidate,
  deleteCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  voteCandidate,
};
