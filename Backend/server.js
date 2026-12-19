import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import urlRoutes from "./routes/url.js";
import dns from "dns";
dns.setServers(["1.1.1.1" , "8.8.8.8"]);

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
 origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST"],
}));

app.use("/", urlRoutes);

console.log(process.env.MONGO_URI);

mongoose.connect(process.env.MONGO_URI)
.then(() =>{
    console.log("connect to mongo db");
     app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
})
  .catch((err) => {
    console.error("Error connecting to MongoDB:", err);
  });