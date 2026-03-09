import mongoose from "mongoose";

const ElectionSchema = new mongoose.Schema(
 {
    electionId: {
      type: String,
      required: true,
    },
    electionName: {
      type: String,
      required: true,
    },
    electionDate: {
      type: String,
      required: true,
    },
    startDate: {
      type: String,
      required: true,
    },
    endDate: {
      type: String,
      required: true,
    },
    endElectionDate: {
      type:Boolean,
        default: false,
    },
    resonToend: {
      type: String,
      default: "",
    }
 },
  { timestamps: true }
);

const Election = mongoose.model("Election", ElectionSchema);
export default Election;