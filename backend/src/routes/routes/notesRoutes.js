import express from "express";
import { getAllNotes } from "../../controllers/notesController.js";

const router =express.Router();

router.get("/",getAllNotes);

router.post("/",createANote);

router.put("/:id",updateANote);

router.delete("/:id",deleteANote);


export default router;

//app.get("/api/notes", (req,res) => {
   // res.status(200).send("you got 5 notes")
//});
//app.post("/api/notes",(req,res) => {
 //   res.status(201).json({message:"note created successfully!"})
//});
//app.put("/api/notes/:id",(req,res) => {
//    res.status(200).json({message:"note updated successfully!"})
//});
//app.delete("/api/notes/:id",(req,res) => {
//    res.status(200).json({message:"note deleted successfully!"})
//});