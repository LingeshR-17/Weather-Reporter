const express = require("express");
const axios = require("axios");
const path = require("path");

const app = express();
const PORT = 4000;   // any free port

const API_KEY = "6be25d5fae93135ba6ce993f7cc2dc1b";

app.use(express.json());

// serve frontend
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/weather", async (req, res) => {
    try {
        const city = req.body.city;

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
        const response = await axios.get(url);

        res.json({
            city: response.data.name,
            temp: response.data.main.temp,
            condition: response.data.weather[0].main,
            humidity: response.data.main.humidity
        });
    } catch (err) {
        res.json({ error: "City not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
