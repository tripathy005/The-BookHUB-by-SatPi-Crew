import User from "../model/usermodel.js";
import bcryptjs from "bcryptjs";


export const signup=async(req,res)=>{
    try {
        const{fullname, email, password ,role}=req.body;
        const user=await User.findOne({email})
        if(user){
            return res.status(400).json({msg:'User already exists'})
        }
        const hashPassword=await bcryptjs.hash(password,10);
        const createdUser=new User({
             fullname:fullname,
             email:email,
             password:hashPassword,
             role:role
            });
       await createdUser.save()
        res.status(201).json(
            {
                message:"User created successfully",
                user:{
                    id:createdUser._id,
                    fullname:createdUser.fullname,
                    email:createdUser.email,
                    role:createdUser.role
                }
            });
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({msg:"Server Error"});
        
    }
};
//controller for login action
export const login=async(req,res)=>{
    try {
        const{email, password}=req.body;
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({msg:'User not found'})
        }
        const isMatch=await bcryptjs.compare(password,user.password);
        if(!isMatch){
            return res.status(400).json({msg:'Invalid password'})
        }
        res.status(200).json({message:"Logged in successfully",user:{
            id:user._id,
            fullname:user.fullname,
            email:user.email,
            role:user.role
        }})
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({msg:"Server Error"});
        
    }
};

//controller for getting user profile

export const getUserProfiles=async(req,res)=>{
    try {
        const user=await User.find()
        res.status(200).json(user);
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({msg:"Server Error"});
        
    }
};

// Delete User Controller
export const deleteUser = async (req, res) => {
    try {
        const userId = req.params.id;
        const user = await User.findByIdAndDelete(userId);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.status(200).json({ message: 'User deleted successfully' });
    } catch (error) {
        console.log("Error: " + error.message);
        res.status(500).json({ msg: "Server Error" });
    }
};

// Update User Profile
export const updateUser = async (req, res) => {
    try {
      const userId = req.params.id;
      const { fullname, oldPassword, newPassword } = req.body;
  
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ msg: "User not found" });
      }
  
      // Check old password
      const isMatch = await bcryptjs.compare(oldPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({ msg: "Incorrect old password" });
      }
  
      // Update fullname if provided
      if (fullname) {
        user.fullname = fullname;
      }
  
      // Update password if new password is provided
      if (newPassword) {
        const hashedPassword = await bcryptjs.hash(newPassword, 10);
        user.password = hashedPassword;
      }
  
      await user.save();
  
      res.status(200).json({
        success: true,
        message: "User profile updated successfully!",
        user: {
          id: user._id,
          fullname: user.fullname,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.log("Error: " + error.message);
      res.status(500).json({ msg: "Server Error" });
    }
  };