const axios = require("axios");

async function geocodePlace(place) {
    const response = await axios.get(
        "https://api.openrouteservice.org/geocode/search",
        {
            params: {
                api_key: process.env.ORS_API_KEY,
                text: place,
                size: 1,
            },
            timeout: 10000,
        }
    );

    const feature = response.data?.features?.[0];

    if (!feature?.geometry?.coordinates) {
        throw new Error(`Location not found: ${place}`);
    }

    return feature.geometry.coordinates;
}

async function getRoute(start, destination) {
    try {
        if (!start || !destination) {
            throw new Error("Starting point and destination are required.");
        }

        console.log("📍 Route request:");
        console.log("Start:", start);
        console.log("Destination:", destination);

        const startCoords = await geocodePlace(start);
        const endCoords = await geocodePlace(destination);

        console.log("Start coordinates:", startCoords);
        console.log("Destination coordinates:", endCoords);

        const routeResponse = await axios.post(
            "https://api.openrouteservice.org/v2/directions/driving-car",
            {
                coordinates: [
                    startCoords,
                    endCoords,
                ],
            },
            {
                headers: {
                    Authorization: process.env.ORS_API_KEY,
                    "Content-Type": "application/json",
                },
                timeout: 15000,
            }
        );

        const summary = routeResponse.data?.routes?.[0]?.summary;

        if (!summary) {
            throw new Error("Route information was not returned.");
        }

        return {
            distance: Number((summary.distance / 1000).toFixed(1)),
            duration: Math.round(summary.duration / 60),
        };

    } catch (err) {
        console.error(
            "❌ Route API Error:",
            err.response?.data || err.message
        );

        throw new Error(
            err.response?.data?.error?.message ||
            err.response?.data?.message ||
            err.message ||
            "Unable to fetch route."
        );
    }
}

module.exports = {
    getRoute,
};