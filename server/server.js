const path = require("path");
const dotenv = require("dotenv");
const imageRoutes = require("./routes/imageRoutes");

// Load .env from server folder
dotenv.config({
    path: path.join(__dirname, ".env"),
});

console.log("ENV PATH:", path.join(__dirname, ".env"));
console.log("PORT:", process.env.PORT);
console.log(process.env.WEATHERAPI_KEY);
console.log("OpenRouter Key:", process.env.OPENROUTER_API_KEY);
console.log("OpenRouter Key Exists:", !!process.env.OPENROUTER_API_KEY);

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});