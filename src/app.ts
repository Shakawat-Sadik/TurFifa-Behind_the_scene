import express from "express";
import dotenv from "dotenv";

dotenv.config();


const app = express();
app.use(express.json());

const port = process.env.PORT || 5000;
const url = process.env.DATABASE_URL