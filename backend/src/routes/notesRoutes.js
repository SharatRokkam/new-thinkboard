import express from "express";
import { getNoteById, createNote, deleteNote, getAllNotes, updateNote } from "../controllers/notesController.js";

const router = express.Router();

// Rest API : Endpoint 
// An endpoint is a combination of a URL + HTTP method that lets the client interact with a specific resource
// CRUD : Create Read Update Delete 
router.get("/", getAllNotes)

router.get("/:id", getNoteById)

router.post("/", createNote)

router.put("/:id", updateNote)

router.delete("/:id", deleteNote)

export default router;
