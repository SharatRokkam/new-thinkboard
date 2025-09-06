import Note from "../models/Note.js"


export async function getAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 }) //newest first
        res.status(200).json(notes)
    }
    catch (error) {
        console.error("Error in getAllNotes controller", error);
        res.status(500).json({ message: "Internal Server Error" })
    }
}


export const getNoteById = async (req, res) => {
    try {
        const note = await Note.findById(req.params.id); // returns plain JSON doc
        if (!note) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.json(note); // ✅ safe to send
    } catch (error) {
        console.error("Error in getNoteById:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export async function createNote(req, res) {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content })
        await newNote.save();
        res.status(201).json({ message: "Note created Successfully" })
    }
    catch (error) {
        console.error("Error in createNote controller", error);
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export async function updateNote(req, res) {
    try {
        const { title, content } = req.body;
        await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true })

        if (!updateNote) return res.status(404).json({ messge: "note not found" })

        res.status(200).json({ message: "Note updated Successfully" })
    }
    catch (error) {
        console.error("Error in updateNote controller", error);
        res.status(500).josn({ message: "Internal Server Error" })
    }
}

export async function deleteNote(req, res) {
    try {
        const { title, content } = req.body;
        await Note.findByIdAndDelete(req.params.id, { title, content })
        res.status(200).json({ message: "Note deleted Successfully" })
    }
    catch (error) {
        console.error("Error in updateNote controller", error);
        res.status(500).json({ message: "Internal Server Error" })
    }
}

