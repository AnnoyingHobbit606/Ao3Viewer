import mongoose from "mongoose";

const timetableShema= new mongoose.Schema(
    {

        date:{
            type: Date,
            required: true,
            unique: false,
            
            },

        name:{
            type: String,
            required:true,
            unique: false,
            trim: true
            },

        wordcount:{
            type: Number,
            required: true,
            }
    },
    {
        versionKey: false
    }
);

const Timetable=mongoose.model("Timetable",timetableShema); //"Timetable" creates collection named "timetables" or uses on if already existing

export default Timetable;
