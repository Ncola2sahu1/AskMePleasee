const { getRoute } = require("../services/routeService");

const fetchRoute = async (req, res) => {

    try {

        const { start, destination } = req.query;

        const route = await getRoute(start, destination);

        res.json({

            success: true,

            route

        });

    }

    catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

module.exports = {

    fetchRoute

};