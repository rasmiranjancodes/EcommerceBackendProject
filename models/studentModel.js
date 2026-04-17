const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true, 
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        phoneno:{
            type: String,
            required: true,
        },
        fathername:{
            type: String,
            required: true,
        },
        mothername:{
            type: String,
            required: true,
        },
        age: {
            type: Number,
            required: true, 
        },
        course: {
            type: String,
            required: true, 
        },
        gender: {
            type: String,
            enum: ["male", "female", "other"],
        },
        profilePicture: {
            type: String,
            required: true,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
    },
    {
        timestamps : true,
});

module.exports = mongoose.model("Student", studentSchema);