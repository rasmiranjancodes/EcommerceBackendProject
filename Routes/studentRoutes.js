const express = require("express");
const { createStudent, getAllStudent, getSingleStudent, updateStudent, deleteStudent } = require("../controller/studentController");
const Protect = require("../middleware/authmiddleware");
const upload = require("../middleware/upload");
const allowRoles = require("../middleware/roleMiddleware");


const router = express.Router();

router.post("/create-student",
    Protect,
    allowRoles,
    upload.single("profilePicture"),
    createStudent);

router.get("/get-all-student", getAllStudent);

router.get("/get-single-student/:id", getSingleStudent);

router.put("/update-student/:id",
    Protect,
    allowRoles,
    upload.single("profilePicture"),
    updateStudent);

router.delete("/delete-student/:id", Protect, allowRoles, deleteStudent);



module.exports = router;