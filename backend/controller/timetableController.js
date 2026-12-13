import express from "express";
import Timetable from "../models/timetableModel.js";
import mongoose from "mongoose";

export const getTimetables= async (req,res)=>{
    
    try {
        const timetables= await Timetable.find({});
        res.status(200).json({succes:true, data:timetables});
    } catch (error) {
        console.log("error in fetching timetable documents", error.message);
        res.status(500).json({succes:false,message:"server error"});
    }
};

export const createTimetable= async (req,res)=>{
    const timetable=req.body;

    if(!timetable.date || !timetable.name || !timetable.wordcount){
            return res.status(400).json({message:"All fields required"})
        }
    
    const newTimetable=new Timetable(timetable);

    try {
        await newTimetable.save();
        res.status(200).json({success:true,data:newTimetable});

    } catch (error) {
        console.error("error in create timetable", error.message);
        res.status(500).json({success:false,message:"server error"});
    }
};

export const updateTimetable= async (req,res) => {
   const {id} =req.params;
   
   const timetable=req.body;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"invalid id"})
    }

   try {

    const updatedTimetable = await Timetable.findByIdAndUpdate(id,timetable,{returnDocument: 'after'});
    res.status(200).json({success:true,data:updatedTimetable});
   } catch (error) {
    res.status(500).json({succes:false,message:"server error"})
   }
}

export const deleteTimetable= async (req,res)=>{
    const {id} =req.params;
    console.log("id: ", id);

        if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({success:false,message:"invalid id"})
    }
    
    try {
        await Timetable.findByIdAndDelete(id);
        res.status(200).json({success:true, message:"document deleted from timetable"});
    } catch (error) {
        res.status(500).json({succes:false,message:"server error"});
    }
};