import express from "express"
import dotenv from "dotenv";
import { connDB } from "./config/db.js";
import schoolRouter from "./routes/schoolRoutes.js";
dotenv.config();

const app = express()

// DATABASE CONNECTION
connDB()

// MIDDLEWARE
app.use(express.json())
app.use(express.urlencoded({ extends: true }))

// ROUTES
app.use("/api/v1",schoolRouter)

const PORT = process.env.PORT
app.listen(PORT, () => {
    console.log("Server is Listening at PORT :", PORT)
})