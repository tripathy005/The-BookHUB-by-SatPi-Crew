import express from 'express';
import {
  signup,
  login,
  getUserProfiles,
  deleteUser,
  updateUser,
} from "../controller/usercontroller.js";
const router =express.Router()

//route for signup
router.post('/signup',signup)
//route for login
router.post('/login',login) 
//route for getting user profiles
router.get('/',getUserProfiles)
//route for del user
router.delete("/:id", deleteUser);
// Route for updating user profile
router.put("/update/:id", updateUser);

export default router;

