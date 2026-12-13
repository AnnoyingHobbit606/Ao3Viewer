import express from "express";
import Fic from "../models/ficsModel.js";
import mongoose from "mongoose";

export const getFics=async (req,res)=>{
    try {
        const fics=await Fic.find({});
        res.status(200).json({success:true,data:fics});
    } catch (error) {
        console.log("error in fetching fic documents", error.message);
         res.status(500).json({succes:false,message:"server error"});
    }
};


export const getOneFic=async(req,res)=>{
    const{id}=req.params;
    
    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"invalid id"})
    }


    try {
    
        const findFic= await Fic.findById(id);
        res.status(200).json({success:true,data:findFic});
        

    } catch (error) {
         res.status(500).json({succes:false,message:"server error"})
    }

};

export const createFic=async(req,res)=>{
   const fic=req.body;
    if(!fic.name || !fic.author[0] || !fic.words 
        || !fic.chapters  || !fic.rating || !fic.warnings[0] 
        || !fic.category || !fic.fandoms[0] )
        
        return res.status(400).json({message:"All fields required"})

        
        

   /* const{name,author,words,chapter,completed,
        rating,warnings,category,fandoms,crossover,
        relationships,tags,series,series_name,favourite}=req.body;*/
    

    const newFic=new Fic(fic);
    

    
    try {
        await newFic.save();
        res.status(200).json({success:true,data:newFic});


    } catch (error) {
        console.error("error in create fic", error.message);
        res.status(500).json({success:false,message:"server error"});
    }
};

export const updateFic= async (req,res) => {
   const {id} =req.params;
   
   const fic=req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"invalid id"})
    }

   try {

    const updateFic = await Fic.findByIdAndUpdate(id,fic,{returnDocument: 'after'});
    res.status(200).json({success:true,data:updateFic});
   } catch (error) {
    res.status(500).json({succes:false,message:"server error"})
   }
}


export const deleteFic= async (req,res)=>{
    const {id} =req.params;
    console.log("id: ", id);

        if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"invalid id"})
    }
    
    try {
        await Fic.findByIdAndDelete(id);
        res.status(200).json({success:true, message:"document deleted from Fics database"});
    } catch (error) {
        res.status(500).json({succes:false,message:"server error"});
    }
};