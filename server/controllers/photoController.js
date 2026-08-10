const axios = require("axios");

const NOMINATIM_URL = "https://nominatim.openstreetmap.org/reverse";
const OVERPASS_URL = "https://overpass-api.de/api/interpreter";
const PEXELS_URL = "https://api.pexels.com/v1/search";

const getDistanceKm = (lat1, lon1, lat2, lon2) => {
    const R = 6371;

    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const getPlaceImage = async (placeName, locationName) => {
    try {
        const query = `${placeName} ${locationName} travel`;

        const response = await axios.get(PEXELS_URL, {
            headers: {
                Authorization: process.env.PEXELS_API_KEY,
            },
            params: {
                query,
                per_page: 3,
                orientation: "landscape",
            },
            timeout: 10000,
        });

        const photo = response.data.photos?.[0];

        return photo
            ? {
                url: photo.src.large2x || photo.src.large,
                photographer: photo.photographer,
                pexelsUrl: photo.url,
            }
            : null;
    } catch (error) {
        console.error(
            `Pexels error for ${placeName}:`,
            error.response?.data || error.message
        );

        return null;
    }
};

const getPoseSuggestions = (placeType = "", placeName = "") => {
    const type = `${placeType} ${placeName}`.toLowerCase();

    if (
        type.includes("beach") ||
        type.includes("coast") ||
        type.includes("water")
    ) {
        return [
            {
                title: "Walking by the Water",
                description:
                    "Walk slowly along the shoreline while looking slightly away from the camera.",
                bestFor: "Sunset",
            },
            {
                title: "Golden Hour Silhouette",
                description:
                    "Stand between the camera and the setting sun for a clean silhouette shot.",
                bestFor: "Sunset",
            },
            {
                title: "Candid Beach Shot",
                description:
                    "Look towards the water and let the photographer capture a natural candid moment.",
                bestFor: "Candid",
            },
        ];
    }

    if (
        type.includes("temple") ||
        type.includes("church") ||
        type.includes("mosque") ||
        type.includes("shrine") ||
        type.includes("monument") ||
        type.includes("historic")
    ) {
        return [
            {
                title: "Classic Landmark",
                description:
                    "Stand slightly sideways with the landmark clearly visible behind you.",
                bestFor: "Portrait",
            },
            {
                title: "Architecture Frame",
                description:
                    "Move slightly away from the landmark and use its architecture to frame yourself.",
                bestFor: "Architecture",
            },
            {
                title: "Walking Shot",
                description:
                    "Walk naturally towards the camera while keeping the landmark in the background.",
                bestFor: "Candid",
            },
        ];
    }

    if (
        type.includes("park") ||
        type.includes("garden") ||
        type.includes("nature")
    ) {
        return [
            {
                title: "Natural Portrait",
                description:
                    "Stand slightly off-center and use trees or flowers as a natural frame.",
                bestFor: "Portrait",
            },
            {
                title: "Walking Candid",
                description:
                    "Walk through the location while looking away from the camera.",
                bestFor: "Candid",
            },
            {
                title: "Wide Landscape",
                description:
                    "Take a wider shot with yourself occupying one side of the frame.",
                bestFor: "Landscape",
            },
        ];
    }

    return [
        {
            title: "Classic Landmark",
            description:
                "Stand slightly sideways and keep the main attraction visible behind you.",
            bestFor: "Portrait",
        },
        {
            title: "Walking Shot",
            description:
                "Walk naturally towards the camera while keeping the location visible.",
            bestFor: "Candid",
        },
        {
            title: "Wide Travel Frame",
            description:
                "Use a wider frame and place yourself slightly to one side of the scene.",
            bestFor: "Travel",
        },
    ];
};

const getPhotoGuide = async (req, res) => {
    try {
        const lat = Number(req.query.lat);
        const lon = Number(req.query.lon);

        if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
            return res.status(400).json({
                success: false,
                message: "Valid latitude and longitude are required.",
            });
        }

        // ---------------------------------------------------------
        // 1. Reverse geocode current location
        // ---------------------------------------------------------

        const locationResponse = await axios.get(NOMINATIM_URL, {
            params: {
                lat,
                lon,
                format: "jsonv2",
                zoom: 18,
                addressdetails: 1,
                namedetails: 1,
            },
            headers: {
                "User-Agent":
                    "AskMePlease Travel App/1.0 (hackathon project)",
            },
            timeout: 10000,
        });

        const locationData = locationResponse.data;
        const address = locationData.address || {};

        const currentLocation =
            locationData.name ||
            address.amenity ||
            address.tourism ||
            address.building ||
            address.road ||
            address.city ||
            "Your current location";

        const city =
            address.city ||
            address.town ||
            address.village ||
            address.municipality ||
            address.state_district ||
            "";

        // ---------------------------------------------------------
        // 2. Find nearby tourist / scenic / historic places
        // ---------------------------------------------------------

        const radius = 5000;

        const overpassQuery = `
[out:json][timeout:20];

(
  nwr(around:${radius},${lat},${lon})["tourism"];
  nwr(around:${radius},${lat},${lon})["historic"];
  nwr(around:${radius},${lat},${lon})["leisure"="park"];
  nwr(around:${radius},${lat},${lon})["natural"~"beach|water|peak|cliff"];
);

out center tags;
`;

        const placesResponse = await axios.post(
            OVERPASS_URL,
            overpassQuery,
            {
                headers: {
                    "Content-Type": "text/plain",
                    "User-Agent":
                        "AskMePlease Travel App/1.0 (hackathon project)",
                },
                timeout: 25000,
            }
        );

        const rawPlaces = placesResponse.data.elements || [];

        const places = rawPlaces
            .map((place) => {
                const placeLat = place.lat ?? place.center?.lat;
                const placeLon = place.lon ?? place.center?.lon;

                const name = place.tags?.name;

                if (
                    !name ||
                    !Number.isFinite(placeLat) ||
                    !Number.isFinite(placeLon)
                ) {
                    return null;
                }

                const distance = getDistanceKm(
                    lat,
                    lon,
                    Number(placeLat),
                    Number(placeLon)
                );

                const type =
                    place.tags?.tourism ||
                    place.tags?.historic ||
                    place.tags?.leisure ||
                    place.tags?.natural ||
                    "scenic";

                return {
                    id: `${place.type}-${place.id}`,
                    name,
                    type,
                    latitude: Number(placeLat),
                    longitude: Number(placeLon),
                    distanceKm: Number(distance.toFixed(1)),
                };
            })
            .filter(Boolean)
            .sort((a, b) => a.distanceKm - b.distanceKm);

        // Remove duplicate names
        const uniquePlaces = places.filter(
            (place, index, array) =>
                array.findIndex(
                    (item) =>
                        item.name.toLowerCase() === place.name.toLowerCase()
                ) === index
        );

        const selectedPlaces = uniquePlaces.slice(0, 6);

        // ---------------------------------------------------------
        // 3. Fetch internet reference photos
        // ---------------------------------------------------------

        const photoSpots = await Promise.all(
            selectedPlaces.map(async (place) => {
                const photo = await getPlaceImage(place.name, city);

                return {
                    ...place,
                    image: photo?.url || null,
                    photographer: photo?.photographer || null,
                    sourceUrl: photo?.pexelsUrl || null,
                    bestFor: getBestFor(place.type),
                    directionsUrl:
                        `https://www.google.com/maps/dir/?api=1&destination=` +
                        `${place.latitude},${place.longitude}`,
                };
            })
        );

        // ---------------------------------------------------------
        // 4. Current-location inspiration photos
        // ---------------------------------------------------------

        const currentPhoto = await getPlaceImage(
            currentLocation,
            city
        );

        // ---------------------------------------------------------
        // 5. Pose suggestions
        // ---------------------------------------------------------

        const poses = getPoseSuggestions(
            locationData.type,
            currentLocation
        );

        return res.json({
            success: true,

            location: {
                name: currentLocation,
                city,
                latitude: lat,
                longitude: lon,
            },

            currentPhoto: currentPhoto
                ? {
                    url: currentPhoto.url,
                    photographer: currentPhoto.photographer,
                    sourceUrl: currentPhoto.pexelsUrl,
                }
                : null,

            photoSpots,

            poses,
        });
    } catch (error) {
        console.error(
            "PHOTO GUIDE ERROR:",
            error.response?.data || error.message
        );

        return res.status(500).json({
            success: false,
            message: "Unable to create photo guide.",
        });
    }
};

const getBestFor = (type = "") => {
    const value = type.toLowerCase();

    if (value.includes("beach") || value.includes("water")) {
        return ["Sunset", "Portrait", "Candid"];
    }

    if (
        value.includes("historic") ||
        value.includes("monument") ||
        value.includes("temple")
    ) {
        return ["Architecture", "Portrait", "Travel"];
    }

    if (value.includes("park") || value.includes("garden")) {
        return ["Nature", "Portrait", "Candid"];
    }

    return ["Portrait", "Travel", "Candid"];
};

module.exports = {
    getPhotoGuide,
};