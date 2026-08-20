import express from "express";
import { loginAdmin, logoutAdmin, registerAdmin } from "../../controller/admin/adminController.js";
import { getDashboardstatus } from "../../controller/admin/adminDashboard.js";


const router = express.Router();

router.post("/register", registerAdmin);
router.post("/login", loginAdmin);
router.post("/logout", logoutAdmin);
router.get("/", getDashboardstatus);

export default router;