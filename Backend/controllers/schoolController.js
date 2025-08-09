import express from "express"
import { createSchoolTables } from "../models/schoolTables.js";
import { connDB } from "../config/db.js";
import { getDistanceFromLatLonInKm } from "../utils/calculateDistance.js";



// ADD THE SCHOOL
export const addSchool = async (req, res) => {
    const { name, address, latitude, longitude } = req.body

    //  Validation of input
    if (!name || !address || latitude == null || longitude == null) {
        return res.status(400).json({ error: "All fields are required" });
    }
    if (typeof name !== "string" || typeof address !== "string") {
        return res.status(400).json({ error: "Name and address must be strings" });
    }
    if (isNaN(latitude) || isNaN(longitude)) {
        return res.status(400).json({ error: "Latitude and longitude must be numbers" });
    }

    try {
        const connection = await connDB();

        await createSchoolTables()
        const query = `INSERT INTO schools (name, address, latitude, longitude) VALUES(?,?,?,?) `

        await connection.execute(query, [name, address, latitude, longitude]);
        await connection.end();

        res.status(201).json({ message: "School added successfully" });

    } catch (error) {
        console.error(" Error adding school:", error.message);
        res.status(500).json({ error: "Server error While Adding school" });
    }
}

// RETRIVE THE SCHOOL BASED ON THE DISTANCE
export const listOfSchool = async (req, res) => {
    try {
        const userLatitude = parseFloat(req.query.latitude)
        const userLongitude = parseFloat(req.query.longitude)

        // Validate the Longitude && Latitude
        if (isNaN(userLatitude) || isNaN(userLongitude) || userLatitude < -90 || userLongitude > 90 || userLatitude < -180 || userLongitude > 180) {
            return res.json({ message: "Invalid or missing latitude/longitude" })
        }

        const connection = await connDB()
        const [schools] = await connection.execute('SELECT id, name, address, latitude, longitude FROM schools');

        // Calculate distance for each school
        const schoolsWithDistance = schools.map((school) => {
            const distance = getDistanceFromLatLonInKm(userLatitude, userLongitude, school.latitude, school.longitude);
            return { ...school, distance }
        })

        // Sort schools by distance ascending (closest first)
        schoolsWithDistance.sort((a, b) => a.distance - b.distance);
        res.json(schoolsWithDistance);

    } catch (error) {
        console.error('Error fetching schools:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
}