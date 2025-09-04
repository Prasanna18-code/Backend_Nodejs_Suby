const Vendor = require('../models/Vendor');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const dotenv = require('dotenv');
dotenv.config();
const secretKey = process.env.WhatIsYourName;




const vendorRegister = async(req,res)=>{
    const {username,email,password}=req.body;
    try{
           const vendorEmail = await Vendor.findOne({email})
           if(vendorEmail){
            return  res.status(400).json({message: 'Vendor already exists with this email'});
           
           }
           const hashedPassword = await bcrypt.hash(password, 10);
           const newVendor = new Vendor({
            username,
            email,
            password: hashedPassword
           });
              await newVendor.save();
              res.status(201).json({message: 'Vendor registered successfully'});
    
}
    catch(err){
        console.error(err);
        res.status(500).json({message: 'Serscklxcver error'});
    }
}
const vendorLogin = async(req,res)=>{
     const{email,password} = req.body;
     try{
         const vendor = await Vendor.findOne({email});
         if(!vendor|| !(await bcrypt.compare(password,vendor.password))){
            return res.status(400).json({message: 'Invalid email or password'});
         }
         const token = jwt.sign({vendorId: vendor._id}, secretKey, {expiresIn: '1h'});
         res.status(200).json({success:"Login successful",token})
         console.log(email,"this is the token",token);

   }catch(err){
        console.error(err);
        res.status(500).json({message: 'ver error'});
   } 
}

const getAllVendors = async (req, res) => {
    try {
        const vendors = await Vendor.find().populate('firm');
        res.status(200).json(vendors);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }

}
const getVendorById = async (req, res) => {
    const vendorID = req.params.id;
    try {
        const vendor = await Vendor.findById(vendorID).populate('firm');
        if (!vendor) {
            return res.status(404).json({ message: 'Vendor not found' });
        }
        res.status(200).json(vendor);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Serverror' });
    }
}
module.exports = {vendorRegister,vendorLogin,getAllVendors,getVendorById};