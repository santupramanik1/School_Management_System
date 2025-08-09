import mysql from "mysql2/promise";
import fs from "fs";

export const connDB = async () => {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
            ssl: {
                ca: fs.readFileSync("./config/ca.pem")
            }
        });

        console.log(" Connected to Aiven MySQL!");

        return connection
    } catch (error) {
        console.error(" MySQL Connection Error:", error.message);
        process.exit(1); // stop the app if DB connection fails
    }
}



