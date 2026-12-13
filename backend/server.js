import express from "express";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import timetableRoutes from "./routes/timetableRoute.js";
import ficRouters from "./routes/ficRoute.js";
import cors from 'cors';

dotenv.config();

const app=express();
const port=process.env.PORT; 

//app.get("/timetables",(req,res)=>{});


/*app.get('/',(req,res)=>{
   console.log(req);
   return res.status(234).send("Welcome to AO3 Viewer")
});*/



app.use(express.json());

app.use(cors());

app.use((req,res,next)=>{
console.log('req method is '+ req.method +' & req URL is '+req.url);

next();
});

app.use('/api/timetables',timetableRoutes);

app.use('/api/fics',ficRouters);

console.log(process.env.MONGO_URI);

  connectDB().then(()=>{
 app.listen(port,()=>{
  
    console.log("listening at http://localhost:"+ port);
 });
 });