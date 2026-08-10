const axios = require("axios");

const getDestinationImage = async (req, res) => {
    try {

        const { destination } = req.query;

        if (!destination) {
            return res.status(400).json({
                success: false,
                message: "Destination is required"
            });
        }

        const response = await axios.get(
            "https://api.pexels.com/v1/search",
            {
                headers: {
                    Authorization: process.env.PEXELS_API_KEY,
                },
                params: {
                    query: destination,
                    per_page: 3,
                    orientation: "landscape",
                },
            }
        );

        const photo = response.data.photos?.[0];

        return res.json({
            success: true,
            images: response.data.photos.map(photo => photo.src.large2x),
        });

    } catch (err) {

        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message,
        });

    }
};

module.exports = {
    getDestinationImage,
};