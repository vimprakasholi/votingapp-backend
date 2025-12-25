import candidate from "../models/Candidate.js";
import candidateService from "../services/candidateService.js";

const getAllCandidates = async (req, res) => {
  try {
    const candidates = await candidateService.getAllCandidates();

    res.status(200).json({ message: "List of candidates", candidates });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Fetching candidates failed." });
  }
};

const getCandidateById = async (req, res) => {
  const id = req.params.id;

  try {
    const candidate = await candidateService.getCandidateById(id);

    res.status(200).json({ message: `Candidate with id: ${id}`, candidate });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Fetching candidate failed." });
  }
};

const createCandidate = async (req, res) => {
  const data = req.body;
  const file = req.file;

  try {
    if (!data)
      return res.status(400).json({ message: "Required fields are missing" });
    if (!data.name)
      return res.status(400).json({ message: "Name is required" });
    if (!data.party)
      return res.status(400).json({ message: "Candidate party is  required" });
    if (!data.age)
      return res.status(400).json({ message: "Candidate age is required" });
    if (!data.voterId)
      return res.status(400).json({ message: "Voter Id is required" });

    const candidate = await candidateService.createCandidate(file, data);

    res
      .status(201)
      .json({ message: "Candidate registration successsful", candidate });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Candidate registration failed." });
  }
};

const updateCandidate = async (req, res) => {
  const id = req.params.id;
  const data = req.body;

  try {
    const updatedCandidate = await candidateService.updateCandidate(id, data);

    res
      .status(201)
      .json({ message: "Candidate update successful", updatedCandidate });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Candidate update failed." });
  }
};

const voteCandidate = async (req, res) => {
  const userId = req.user._id;
  const candidateId = req.params.id;

  try {
    const votedCandidate = await candidateService.voteCandidate(
      userId,
      candidateId
    );

    res.status(201).json({ message: "User vote successful", votedCandidate });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Candidate vote failed." });
  }
};

const deleteCandidate = async (req, res) => {
  const id = req.params.id;

  try {
    await candidateService.deleteCandidate(id);

    res
      .status(201)
      .json({ message: `Candidate delete successful with id: ${id}` });
  } catch (error) {
    res
      .status(error.statusCode || 500)
      .json({ message: error.message || "Candidate delete failed." });
  }
};

export default {
  createCandidate,
  deleteCandidate,
  getAllCandidates,
  getCandidateById,
  updateCandidate,
  voteCandidate,
};
