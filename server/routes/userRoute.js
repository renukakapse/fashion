import express from "express";

import {
  createUser,
  deleteuser,
  getallUser,
  getUserId,
  login,
  logoutUser,
  profile,
  updateUser,
} from "../controller/userController.js";

import { protectRoute } from "../middleware/authentication.js";

const router = express.Router();

// ================= CREATE USER =================
router.post("/createuser", createUser);

// ================= LOGIN =================
router.post("/login", login);

// ================= LOGOUT =================
router.post("/logout", logoutUser);

// ================= GET ALL USERS =================
router.get("/getall", getallUser);

// ================= GET USER BY ID =================
router.get("/getUserId/:id", getUserId);

// ================= UPDATE USER =================
router.put("/updateuser/:id", updateUser);

// ================= DELETE USER =================
router.delete("/deleteuser/:id", deleteuser);

// ================= USER PROFILE =================
router.get("/profile", protectRoute, profile);

export default router;