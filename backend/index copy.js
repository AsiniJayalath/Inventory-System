import express from "express";
import notesRoutes from "../routes/notesRoutes.js"
import transactionRoutes from "./routes/transactionRoutes.js"; 

const app =express();
app.use("/api/products",notesRoutes);
app.use("/api/transactions", transactionRoutes);


app.listen(5001, () => {
    console.log("Server started on PORT: 5001");
});