import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import bycrypt from "bcryptjs";
export const  registerUser  = async (req,res)=>{
    const {username,email, password} = req.body;
    const isUserExist = await userModel.findOne({$or:[{username},{email}]});

    if(isUserExist){
        return res.status(400).json({message:"User already exists"});
    }

    const newUser = await userModel.create({
        username,
        email,
        password : await bycrypt.hash(password,10),
    })

    const token = jwt.sign({id:newUser._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.cookie("token",token,{
        httpOnly:true,
        maxAge: 1000*60*60*24,
    })
    res.status(201).json({message:"User registered successfully"});
}


export const getMe = async (req, res) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(401).json({
            message: "Token not found"
        });
    }

    let decoded;
    try{
        decoded = jwt.verify(token,process.env.JWT_SECRET);
    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        });
    }

    console.log(decoded);
    const user = await userModel.findById(decoded.id);

    res.status(200).json({
        message: "User fetched successfully",
        user
    });
};

export const loginUser = async (req, res) => {
    const {email,password} = req.body;

    const user = await userModel.findOne({email});
    if(!user){
        return res.status(404).json({message:"User not found"});
    }
    const isPasswordValid = await bycrypt.compare(password,user.password);
    if(!isPasswordValid){
        return res.status(401).json({message:"Invalid password"});
    }
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    res.cookie("token",token,{
        httpOnly:true,
        maxAge: 1000*60*60*24,
    })
    res.status(200).json({message: "User logged in successfully"});
} 

