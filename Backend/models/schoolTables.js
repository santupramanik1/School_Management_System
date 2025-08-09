import { connDB } from "../config/db.js"

export const createSchoolTables = async () => {
    const connection =await connDB()

    const createTableSQL = `
        CREATE TABLE IF NOT EXISTS schools (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            address VARCHAR(255) NOT NULL,
            latitude FLOAT NOT NULL,
            longitude FLOAT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    try {
        await connection.execute(createTableSQL)
        console.log(" 'schools' table created successfully!");
    } catch (error) {
        console.error(" Error creating 'schools' table:", error.message);
    } finally {
        await connection.end();
    }
}