

import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
    email :{
        type: String,
        required: true,
        unique: true,
    },
    type :{
        type: String,
        required: true,
        enum: ["admin", "superadmin"],
    },
    password :{
        type: String,
        required: true,
    },
    name:{
        type: String,
        required: true,
    }
}, {
    timestamps: true,
});


const Admin = mongoose.model("Admin", AdminSchema);
export default Admin;