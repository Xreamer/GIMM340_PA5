import "dotenv/config";
import express from "express";
import { query } from "./connection.js";
import { sendSMS } from "./twilio.js";

const app = express();

app.use(express.json());

app.post("/api/distance-sensor", async (req, res) => {
    console.log("Received distance sensor data:", req.body);
    try {
        const insertSql = `
            INSERT INTO arduino (duration, distance)
            VALUES (?, ?)
        `;
        const result = await query(insertSql, [
            req.body.duration,
            req.body.distance,
        ]);
        res.status(201).json({ message: 'Distance sensor data successfully added to the database! ＼(＾▽＾)／' });
    } catch (error) {
        console.error("Error adding distance sensor data:", error);
        res.status(500).json({ message: "Error adding distance sensor data" });
    }
});

app.post("/api/dht-sensor", async (req, res) => {
    console.log("Received DHT sensor data:", req.body);
    try {
        const insertSql = `
            INSERT INTO sensor_data (temperature, humidity)
            VALUES (?, ?)
        `;
        const result = await query(insertSql, [
            req.body.temperature,
            req.body.humidity,
        ]);
        res.status(201).json({ message: 'DHT sensor data successfully added to the database! ＼(＾▽＾)／' });
    } catch (error) {
        console.error("Error adding DHT sensor data:", error);
        res.status(500).json({ message: "Error adding DHT sensor data" });
    }
});

app.post("/api/sms", async (req, res) => {
    console.log("Received message");
    try {
        sendSMS(
            "sms_internal_alerts",
            process.env.TWILIO_PHONE_NUMBER,
            process.env.MY_PHONE_NUMBER,
        );
        res.status(201).json({ message: 'Message successfully sent! ＼(＾▽＾)／' });
    } catch (error) {
        console.error("Error sending message:", error);
        res.status(500).json({ message: "Error sending message" });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
