const OpenAI = require("openai");
const axios = require("axios");
const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function generateTripPlan(prompt) {
  try {
    if (!process.env.OPENROUTER_API_KEY) {
      throw new Error("OPENROUTER_API_KEY is missing on the server");
    }

    console.log("========== GENERATE TRIP ==========");
    console.log("Prompt:", prompt);

    const completion = await client.chat.completions.create({
      model: "openrouter/free",
      messages: [
        {
          role: "system",
          content: `
You are AskMePlease AI, a professional travel planner.

Your ONLY job is to generate valid JSON.

Return ONLY valid JSON.
Do not use markdown.
Do not use code fences.
Do not write explanations before or after the JSON.

Return exactly this structure:

{
  "trips": [
    {
      "id": 1,
      "title": "Budget Route",
      "transport": "Train",
      "distance": "1200 km",
      "travelTime": "18 hr",
      "hotel": "Budget Hotel",
      "hotelRating": 4.2,
      "food": {
        "breakfast": "Included",
        "lunch": "₹250",
        "dinner": "₹350"
      },
      "duration": "3 Days",
      "totalCost": 9000,
      "rating": 4.5,
      "imageType": "Temple",
      "weather": "22°C Pleasant",
      "budgetType": "Budget Friendly",
      "places": [
        "Place 1",
        "Place 2",
        "Place 3"
      ],
      "included": [
        "Hotel",
        "Breakfast",
        "Transport",
        "Sightseeing"
      ],
      "excluded": [
        "Shopping",
        "Insurance"
      ],
      "carryItems": [
        "Government ID",
        "Power Bank",
        "Medicines"
      ],
      "aiRecommendation": "Perfect for families looking for a comfortable budget trip.",
      "itinerary": [
        "Reach destination, hotel check-in and explore the local market.",
        "Visit major attractions and enjoy local food.",
        "Breakfast, checkout and return journey."
      ]
    }
  ]
}

Rules:
1. Return exactly 3 trips.
2. Never exceed the user's budget.
3. Budget Route must be cheapest.
4. Comfortable Route must cost more than Budget Route.
5. Luxury Route must cost more than Comfortable Route.
6. All three prices must be different.
7. Luxury Route should use the highest possible budget without exceeding it.
8. Every trip must contain distance, travelTime and transport.
9. travelTime must match the selected transport.
10. places must contain 3-6 places.
11. included must contain 3-5 items.
12. excluded must contain 2-4 items.
13. carryItems must contain 3-5 items.
14. hotelRating must be between 3.5 and 5.
15. itinerary must contain detailed activities.
16. Return ONLY JSON.
`
        },
        {
          role: "user",
          content: prompt
        }
      ],

      response_format: {
        type: "json_object"
      }
    });

    const rawAnswer = completion?.choices?.[0]?.message?.content;

    console.log("========== AI RAW RESPONSE ==========");
    console.log(rawAnswer);

    if (!rawAnswer) {
      throw new Error("AI returned an empty response");
    }

    // Remove markdown fences if the model/provider still adds them.
    let cleanAnswer = rawAnswer
      .replace(/```json/gi, "")
      .replace(/```/g, "")
      .trim();

    // If there is any accidental text before/after JSON,
    // extract the actual JSON object.
    const firstBrace = cleanAnswer.indexOf("{");
    const lastBrace = cleanAnswer.lastIndexOf("}");

    if (firstBrace === -1 || lastBrace === -1) {
      console.error("AI did not return JSON:", cleanAnswer);
      throw new Error("AI returned an invalid JSON response");
    }

    cleanAnswer = cleanAnswer.slice(firstBrace, lastBrace + 1);

    let parsed;

    try {
      parsed = JSON.parse(cleanAnswer);
    } catch (parseError) {
      console.error("========== JSON PARSE ERROR ==========");
      console.error(parseError.message);
      console.error("AI RESPONSE:", cleanAnswer);

      throw new Error("AI returned invalid JSON");
    }

    if (!parsed.trips || !Array.isArray(parsed.trips)) {
      throw new Error("AI response does not contain a valid trips array");
    }

    console.log("Generated trips:", parsed.trips.length);

    return JSON.stringify(parsed);

  } catch (err) {
    console.error("========== OPENROUTER ERROR ==========");
    console.error(err);

    if (err.response?.data) {
      console.error("OpenRouter response:", err.response.data);
    }

    throw err;
  }
}
async function getWeather(city) {
  const key = process.env.WEATHER_API_KEY;

  if (!key) {
    throw new Error("WEATHER_API_KEY is missing on server");
  }

  const url =
    `https://api.weatherapi.com/v1/current.json` +
    `?key=${encodeURIComponent(key)}` +
    `&q=${encodeURIComponent(city)}`;

  try {
    const { data } = await axios.get(url);

    return `
🌤 Weather in ${data.location.name}

🌡 Temperature : ${data.current.temp_c}°C

🤗 Feels Like : ${data.current.feelslike_c}°C

💧 Humidity : ${data.current.humidity}%

☁ Condition : ${data.current.condition.text}
`;
  } catch (error) {
    console.error(
      "Weather API Error:",
      error.response?.data || error.message
    );

    throw new Error("Weather service is currently unavailable");
  }
}


async function chatWithAIService(message) {
  const lower = message.toLowerCase();

  const weatherKeywords = [
    "weather",
    "temperature",
    "rain",
    "rainfall",
    "snow",
    "humidity",
    "forecast",
    "climate",
    "hot",
    "cold"
  ];

  const isWeatherQuery = weatherKeywords.some(word =>
    lower.includes(word)
  );

  if (isWeatherQuery) {


    const cityMatch = message.match(
      /\b(?:in|of|at)\s+([a-zA-Z\s]+)$/i
    );

    const city = cityMatch
      ? cityMatch[1].trim()
      : "Delhi";

    return await getWeather(city);
  }
  const routeKeywords = [
    "route",
    "distance",
    "how far",
    "travel time",
    "reach",
    "go from",
    "path"
  ];

  const isRouteQuery = routeKeywords.some(word =>
    lower.includes(word)
  );

  if (isRouteQuery) {

    const match = message.match(/from\s+(.*?)\s+to\s+(.*)/i);

    if (!match) {
      return "Please write like:\nRoute from Delhi to Agra";
    }

    const start = match[1].trim();
    const destination = match[2].trim();

    return await getRoute(start, destination);
  }
  async function getRoute(start, destination) {

    const url = `http://localhost:5000/api/route?start=${encodeURIComponent(start)}&destination=${encodeURIComponent(destination)}`;

    const { data } = await axios.get(url);

    if (!data.success) {

      return "Couldn't calculate route.";

    }

    return `
🗺 Route

📍 From : ${start}

🏁 To : ${destination}

📏 Distance : ${data.route.distance} km

🚗 Duration : ${Math.floor(data.route.duration / 60)} hr ${data.route.duration % 60} min
`;

  }

  const completion = await client.chat.completions.create({
    model: "openrouter/free",

    messages: [

      {

        role: "system",

        content: `
You are AskMe AI.

You are a friendly travel assistant.

Answer shortly.

Help with

Hotels

Flights

Weather

Tourist Places

Packing

Travel Tips

Budget

Food

Don't generate full itineraries.

`

      },

      {

        role: "user",

        content: message

      }

    ]

  });

  return completion.choices[0].message.content;

}
module.exports = {
  generateTripPlan,
  chatWithAIService
};