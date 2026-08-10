const { getWeather } = require("../services/weatherService");

const fetchWeather = async (req, res) => {

    try {

        const { city } = req.query;

        if (!city) {

            return res.status(400).json({
                success: false,
                message: "City is required."
            });

        }

        const weather = await getWeather(city);

        return res.json({
            success: true,
            weather
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    fetchWeather
};