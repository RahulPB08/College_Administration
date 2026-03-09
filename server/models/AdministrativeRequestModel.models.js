import mongoose from "mongoose";

const AdministrativeRequestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title of the requirement is required"],
      trim: true,
      maxLength: [100, "Title cannot exceed 100 characters"],
    },
    requirements: {
      type: String,
      required: [true, "Requirement details are required"],
      trim: true,
    },
    requirementsType:{
      type:String,
      enum:["String","file"]
    },
    status: {
      type: String,
      enum: ["open", "closed"],
      default: "open",
    },
    dueDate:{
      type:String
    },
    submissions: [
      {
        studentEmail: {
          type: String,
          required: [true, "Student email is required"],
          trim: true,
        },
        submissionDetails: {
          type: String,
          required: [true, "Submission details are required"],
          trim: true,
        },
        submittedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  { timestamps: true }
);

const AdministrativeRequest = mongoose.model("AdministrativeRequest", AdministrativeRequestSchema);

export default AdministrativeRequest;