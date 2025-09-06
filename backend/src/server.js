import express from "express";
import notesRoutes from "../src/routes/notesRoutes.js"
import { connectDB } from "./config/db.js";
import dotenv from 'dotenv'

dotenv.config()

const PORT = process.env.PORT || 5001;

console.log(process.env.MONGO_URI)
const app = express();

connectDB();


//Middleware
//This is use to read the data added by user in FORM
app.use(express.json())

app.use("/api/notes", notesRoutes)


app.listen(PORT, () => {
    console.log("Server started on PORT : 5001");

})


// MVC - Model View Controller 