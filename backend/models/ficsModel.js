import { Int32 } from "mongodb";
import mongoose from "mongoose";

    const ficsSchema =new mongoose.Schema(
        {
            name:{
                type:String,
                required:true,
                unique:false
            },
            author:{
                type:[String],
                required:true,
                unique:false
            },
        
            words:{
                type:Int32,
                required:true,
                unique:false
            },
            chapters:{
                type:Int32,
                required:true,
                unique:false
            },
            completed:{
                type:Boolean,
                required:true,
                unique:false
            },
            rating:{
                type:String,
                required:true,
                unique:false
            },
            warnings:{
                type:[String],
                required:true,
                unique:false
            },
            category:{
                type:String,
                required:true,
                unique:false
            },
            fandoms:{
                type:[String],
                required:true,
                unique:false
            },
            crossover:{
                type:Boolean,
                required:true,
                unique:false
            },
            relationships:{
                type:[String],
                required:false,
                unique:false

            },
            tags:{
                type:[String],
                required:false,
                unique:false
            },
            series:{
                type:Boolean,
                required:true,
                unique:false
            },
            series_name:{
                type:[String],
                required:false,
                unique:false
            },
            favourite:{
                type:Boolean,
                required:true,
                unique:false
            }
        },
        {
            versionKey:false
        }

    );

    const Fic=mongoose.model("Fic",ficsSchema);
    
    export default Fic;