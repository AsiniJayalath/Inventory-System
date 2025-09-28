import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import transactionRoutes from "./routes/transactionRoutes.js"; 

import cors from "cors";

dotenv.config();
//connectDB();  // 

const app = express();

app.use(cors({
    origin:"http://localhost:5173"
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
// this middleware pass the JSON bodies: req.body
app.use(rateLimiter);

//custom middleware
//app.use((req,res,next) => {
//console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//next();
//});

app.use("/api/products", notesRoutes);
app.use("/api/transactions", transactionRoutes);

connectDB().then(() => {
app.listen(5001, () => {
    console.log("Server started on PORT: 5001");
});

    
})

