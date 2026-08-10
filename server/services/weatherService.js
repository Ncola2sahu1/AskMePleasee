const axios = require("axios");

async function getWeather(city) {

    try {

        const url = `https://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;

        const { data } = await axios.get(url);

        return {

            city: data.location.name,

            country: data.location.country,

            temperature: data.current.temp_c,

            feelsLike: data.current.feelslike_c,

            humidity: data.current.humidity,

            weather: data.current.condition.text,

            description: data.current.condition.text,

            icon: `https:${data.current.condition.icon}`

        };

    } catch (err) {

        console.log(err.response?.data || err.message);

        throw new Error("Unable to fetch weather.");

    }

}

module.exports = {
    getWeather
};