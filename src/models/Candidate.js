import { VOTER_ID_REGEX } from "../constants/regex.js";

import mongoose from "mongoose";

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Candidate name is required"],
  },
  party: {
    type: String,
    required: [true, "Party name is required"],
  },
  age: {
    type: Number,
    required: [true, "Candidate age is required"],
  },
  voterId: {
    type: String,
    required: [true, "Voter ID is required"],
    validate: {
      validator: (val) => {
        return VOTER_ID_REGEX.test(val);
      },
      message: "Invalid Voter ID",
    },
    unique: [true, "Voter ID must be unique"],
  },
  profileImageUrl: String,
  votes: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      votedAt: {
        type: Date,
        default: Date.now(),
      },
    },
  ],
  voteCount: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const candidate = mongoose.model("Candidate", candidateSchema);
export default candidate;
