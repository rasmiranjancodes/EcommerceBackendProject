const usermodel = require("../models/usermodel");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const { get } = require("mongoose");


// Register User
const registerUser = async (req, res) => {
    try {
        const { name, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await usermodel.findOne({ email });
        if (existingUser) {
            return res.json({
                message: "User already exists",
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = await usermodel.create({
            name,
            email,
            password: hashedPassword,
            role,
        });

        const Token = generateToken(newUser);
        res.cookie("Token", Token, {
            httpOnly: true,
            secure: false,        // ✅ fix
            sameSite: "lax",      // ✅ add
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(201).json({
            message: "User registered successfully",
            newUser: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error registering user",
            error: error.message,
        });
    }
};

// Login User
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const newUser = await usermodel.findOne({ email });

        if (!newUser) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        const ispasswordMatch = await bcrypt.compare(password, newUser.password);
        if (!ispasswordMatch) {
            return res.status(400).json({
                message: "Invalid email or password",
            });
        }

        const Token = generateToken(newUser);
        res.cookie("Token", Token, {
            httpOnly: true,
            secure: false,        // ✅ fix
            sameSite: "lax",      // ✅ add
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });
        res.status(201).json({
            message: "User Login successfully",
            newUser: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role,
            }
        });

    } catch (error) {
        res.status(500).json({
            message: "Error logging in user",
            error: error.message,
        });

    }
};

// Logout User
const logoutUser = (req, res) => {
    try {
        res.cookie("Token", "", {
            httpOnly: true,
            expires: new Date(0),
        });

        res.json({
            message: "User logged out successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Error logging out user",
            error: error.message,
        });
    }
};

// Get all admission officers
const getAllAdmissionOfficers = async (req, res) => {
    try {
        const admissionOfficers = await usermodel.find({ role: "admissionOfficer" }).select("-password");
        res.status(200).json({
            message: "Admission officers fetched successfully",
            totalofficers: admissionOfficers.length,
            admissionOfficers,
        });

    } catch (error) {
        res.status(500).json({
            message: "Error fetching admission officers",
            error: error.message,
        });
    }
};

// Get single admission Officer
const getSingleadmissionOfficer = async(req, res) => {
    try {
        const admissionOfficer = await usermodel.findById(req.params.id);
        if(!admissionOfficer){
            res.status(404).json({
                message: "Admission officer not found",
            });
        }

        res.status(200).json({
            message: "Admission officer fetched successfully",
            admissionOfficer,
        });
        
    } catch (error) {
        res.status(500).json({
            message: "Error fetching admission officer",
            error: error.message,
        });
    }
};

// Get All Teachers
const getAllTeachers = async (req, res) => {
    try {
        const teachers = await usermodel.find({ role: "teacher" }).select("-password");
        res.status(200).json({
            message: "Teachers fetched successfully",
            totalTeachers: teachers.length,
            teachers,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error fetching teachers",
            error: error.message,
        });
    }
};

// Get Single Teacher
const getSingleTeacher = async (req, res) => {
    try {
        const teacher = await usermodel.findById(req.params.id);
        if (!teacher) {
            res.status(404).json({
                message: "Teacher not found",
            });
        }

        res.status(200).json({
            message: "Teacher fetched successfully",
            teacher,
        });
    } catch (error) {
        res.status(500).json({
            message: "Error fetching teacher",
            error: error.message,
        });
    }
};


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getAllAdmissionOfficers,
    getSingleadmissionOfficer,
    getAllTeachers,
    getSingleTeacher,
};