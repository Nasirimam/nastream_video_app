import express from "express";
import {
  login,
  logout,
  onboard,
  signup,
} from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.post("/onboarding", protectRoute, onboard);

// It Checks if the user is logged in and returns the user data
router.get("/me", protectRoute, (req, res) => {
  res.status(200).json({ user: req.user });
});

export default router;
