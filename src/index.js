import express from 'express'
import cors from 'cors'
import dotenv from "dotenv";
dotenv.config({
  path: "../.env"
});
import { appRouter } from './routes/route.js';
const app=express();



app.use(express.json());
app.use(cors());
app.use('/api/v1', appRouter)

app.listen(3000, ()=>{
    console.log("the app is listening to port 3000");
})