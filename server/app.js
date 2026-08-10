const express = require("express");
const photoRoutes = require("./routes/photoRoutes");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const aiRoutes = require("./routes/aiRoutes");
const weatherRoutes = require("./routes/weatherRoutes");
const routeRoutes = require("./routes/routeRoutes");
const imageRoutes = require("./routes/imageRoutes");
const app = express();

const cors = require("cors");

const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:5173",
    "https://ask-me-please-theta.vercel.app",
];

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests without an origin
            // such as Postman/server-to-server requests.
            if (!origin) {
                return callback(null, true);
            }

            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }

            return callback(new Error("Not allowed by CORS"));
        },
        credentials: true,
    })
);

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