const express = require("express");
const photoRoutes = require("./routes/photoRoutes");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const aiRoutes = require("./routes/aiRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const routeRoutes = require("./routes/routeRoutes");
const imageRoutes = require("./routes/imageRoutes");
const app = express();

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use("/api/photo-guide", photoRoutes);
app.use("/api/weather", weatherRoutes);
app.use("/api/route", routeRoutes);
app.use("/api", aiRoutes);
app.use("/api/image", imageRoutes);
// Test Route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "🚀 AskMePlease Travel API is running successfully!"
    });
});

module.exports = app;