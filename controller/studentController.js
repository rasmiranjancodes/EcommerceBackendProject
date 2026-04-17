const cloudinary = require("../config/cloudinary");
const studentModel = require("../models/studentModel");

// Create student registration controller
const createStudent = async (req, res) => {
    try {
        const { name, email, password, phoneno, fathername, mothername, age, course, gender, profilePicture } = req.body;

        let profilePictureUrl = "";
        if(req.file){
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "student_profiles",
            });
            profilePictureUrl = result.secure_url;
        };
            
        const student_profiles = await studentModel.create({
            name,
            email,
            password,
            phoneno,
            fathername,
            mothername,
            age,
            course,
            gender,
            profilePicture: profilePictureUrl,
            createdBy: req.user._id,
        });
        return res.status(200).json({
            message: "Student registration successfully",
            student_profiles,
        });
       
    } catch (error) {
        return res.status(500).json({
            message: "Error creating student registration",
            error: error.message,
        });
    }
};

// get all student
const getAllStudent = async (req, res) => {
    try {
        const students = await studentModel.find();
        res.status(200).json({
            message: "Students retrieved successfully",
            totalStudents: students.length,
            students,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving students",
            error: error.message,
        });
    }
};

// get single student
const getSingleStudent = async (req, res) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
            });
        }
        res.status(200).json({
            message: "Student retrieved successfully",
            student,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving student",
            error: error.message,
        });
    }
};

// update student
const updateStudent = async (req, res) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
            });
        }
        
        if(req.file){
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "student_profiles",
            });
            student.profilePicture = result.secure_url; 
        }

        const updatedStudent = await studentModel.findByIdAndUpdate(req.params.id, req.body, { returnDocument: "after" });
        res.status(200).json({
            message: "Student updated successfully",
            updatedStudent,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating student",
            error: error.message,
        });
    }
};

// Delete student
const deleteStudent = async (req, res) => {
    try {
        const student = await studentModel.findById(req.params.id);
        if (!student) {
            return res.status(404).json({
                message: "Student not found",
            });
        }

        await studentModel.findByIdAndDelete(req.params.id);
        res.status(200).json({
            message: "Student deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting student",
            error: error.message,
        });
    }
};

module.exports = {
    createStudent,
    getAllStudent,
    getSingleStudent,
    updateStudent,
    deleteStudent,
};