const { chatWithAIService, generateTripPlan } = require("../services/aiService");

const planTrip = async (req, res) => {
    console.log("====== PLAN TRIP ======");
    console.log(req.body);
    try {

        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({
                success: false,
                message: "Prompt is required."
            });
        }

        const answer = await generateTripPlan(prompt);

        console.log(answer);


        const cleanAnswer = answer
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        const parsed = JSON.parse(cleanAnswer);

        return res.status(200).json({
            success: true,
            trips: parsed.trips
        });

    } catch (err) {

        console.log(err.message);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

const chatWithAI = async (req, res) => {

    try {

        const { message } = req.body;

        const answer = await chatWithAIService(message);

        return res.json({
            success: true,
            answer
        });

    }

    catch (err) {

        console.log(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {

    planTrip,

    chatWithAI

};