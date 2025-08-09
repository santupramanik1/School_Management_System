import express from "express"
import { addSchool, listOfSchool } from "../controllers/schoolController.js"

const router = express.Router()

// CONTROLLER
router.post("/addSchool", addSchool)
router.get("/listSchools",listOfSchool)

export default router