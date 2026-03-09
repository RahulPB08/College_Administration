import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema({
    complaintCID: {
        type: String,
        required: true,
        unique: true,
    },
    comments: [{
        comment: {
            type: String,
            required: true,
        },
        by: {
            type: String,
            required: true,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    }],
}, {
    timestamps: true,
});

const Complaint = mongoose.model("Complaint", ComplaintSchema);
export default Complaint;
