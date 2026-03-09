import mongoose from "mongoose";

const cheatingSchema = new mongoose.Schema({
    studentEmail:{
        type: String,
        required: true
    },
    proof:{
        type: String,
        required: true
    },
    subject:{
        type: String,
        required: true
    },
    description:{
        type: String,
        required: true
    }
},{
    timestamps: true
});

const Cheating = mongoose.model("Cheating", cheatingSchema);
export default Cheating;