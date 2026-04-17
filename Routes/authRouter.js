const express = require("express");


const { getAllAdmissionOfficers, getSingleadmissionOfficer, getAllTeachers, getSingleTeacher } = require("../controller/user.controller");
const Protect = require("../middleware/authmiddleware");
const isAdmin = require("../middleware/adminMiddleware");

const Router = express.Router();

Router.get(
  "/get-All-admission-officers",
  Protect,     
  isAdmin,     
  getAllAdmissionOfficers
);
Router.get(
  "/get-single-admission-officer/:id",
  Protect,     
  isAdmin,    
  getSingleadmissionOfficer
);

Router.get(
  "/get-all-teachers",
  Protect,     
  isAdmin,    
  getAllTeachers
);
Router.get(
  "/get-single-teacher/:id",
  Protect,     
  isAdmin,    
  getSingleTeacher
);

module.exports = Router;