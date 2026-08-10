const OpenAI = require("openai");
const axios = require("axios");
const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

async function generateTripPlan(prompt) {
  try {
    const completion = await client.chat.completions.create({
      model: "google/gemma-4-26b-a4b-it:free",

      messages: [
        {
          role: "system",
          content: `
You are AskMePlease AI.

You are the world's best travel planner.

Your ONLY job is to generate valid JSON.

Never write markdown.
Never write explanations.
Never write \`\`\`json.

Always return ONLY valid JSON.
Return EXACTLY this JSON structure:

{
  "trips":[
    {
      "id":1,
      "title":"Budget Route",
      "transport":"Train",
"distance":"1200 km",
"travelTime":"18 hr",
      "hotel":"Budget Hotel",
      "hotelRating":4.2,
      "food":{
"breakfast":"Included",
"lunch":"₹250",
"dinner":"₹350"
}
      "duration":"3 Days",
      "totalCost":9000,
      "rating":4.5,
      "imageType":"Temple",
      "weather":"22°C Pleasant",

      "budgetType":"Budget Friendly",

      "places":[
        "Place 1",
        "Place 2",
        "Place 3"
      ],

      "included":[
        "Hotel",
        "Breakfast",
        "Transport",
        "Sightseeing"
      ],

      "excluded":[
        "Shopping",
        "Insurance"
      ],

      "carryItems":[
        "Government ID",
        "Power Bank",
        "Medicines"
      ],

      "aiRecommendation":"Perfect for families looking for a comfortable budget trip.",

      "itinerary":[
        "Reach destination, hotel check-in and explore the local market.",
        "Visit major attractions, enjoy local food and shopping.",
        "Breakfast, checkout and return journey."
      ]
    }
  ]
}

IMPORTANT RULES

1. Never exceed the user's budget.
2. If budget is too low, reduce hotel quality.
3. If still not possible, suggest cheaper transport.
4. totalCost must always be less than or equal to the user's budget.
5. Always return exactly 3 travel options.
6. Return ONLY JSON. No markdown, no explanation.
7. itinerary must contain detailed activities, not only "Day 1", "Day 2".
8. aiRecommendation must be 1-2 lines.
9. included must contain 3-5 items.
10. excluded must contain 2-4 items.
11. carryItems must contain 3-5 useful travel items.
12. places must contain 3-6 famous tourist places.
13. hotelRating must be between 3.5 and 5.
14. image must match the destination as closely as possible.
15. Budget Route must ALWAYS be the cheapest option.
16. Comfortable Route must ALWAYS cost more than Budget Route.
17. Luxury Route must ALWAYS cost more than Comfortable Route.
18. The three prices must never be equal.
19. If user's budget is ₹10000 then an example is:
Budget : ₹7200
Comfort : ₹8600
Luxury : ₹10000
20. Luxury should always use the highest possible budget without exceeding it.
21. travelTime must depend on transport.

Flight = 1-4 hours

Train = 8-30 hours

Bus = 6-20 hours

Train + Cab = slightly faster than Train
22. Budget hotel rating between 3.8 and 4.3

Comfort hotel rating between 4.2 and 4.6

Luxury hotel rating between 4.7 and 5.0
23. Image must match the destination.

Examples

Goa -> Beach

Manali -> Snow Mountains

Jaipur -> Hawa Mahal

Vaishno Devi -> Temple

Agra -> Taj Mahal
24. Every trip MUST include:
    distance
    travelTime
    transport

25. distance and travelTime MUST describe the selected transport.

26. Never use road distance for Flight.

27. Never use flight time for Train, Bus or Car.

28. Budget Route should prefer Train, Bus or Car over Flight
    whenever a practical ground option exists within budget.
`
        },

        {
          role: "user",
          content: prompt,
        },
      ],
    });


    return completion.choices[0].message.content;
  } catch (err) {
    console.error(err);
    throw err;
  }
}
async function getWeather(city) {

  const key = process.env.WEATHER_API_KEY;

  const url = `https://api.weatherapi.com/v1/current.json?key=${key}&q=${encodeURIComponent(city)}`;

  const { data } = await axios.get(url);

  return `
🌤 Weather in ${data.location.name}

🌡 Temperature : ${data.current.temp_c}°C

🤗 Feels Like : ${data.current.feelslike_c}°C

💧 Humidity : ${data.current.humidity}%

☁ Condition : ${data.current.condition.text}
`;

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

    model: "google/gemma-4-26b-a4b-it:free",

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