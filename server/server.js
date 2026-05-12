import dotenv from "dotenv";
dotenv.config();

import { connectDB } from "./src/utils/db.js";
import express from "express";
const app = express();

const port = process.env.PORT || 8000;

app.listen(port, () =>{
    connectDB();
    console.log(`server started at port ${port}`)
})

