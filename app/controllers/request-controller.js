const userRequests = require("../models/request-model");
const requestValidation = require("../validations/request-validation");

const requestCtlr = {};

/* CREATE REQUEST */
requestCtlr.create = async (req, res) => {
    try {
        const { error, value } = requestValidation.validate(req.body, { abortEarly: false });
        if (error) {
            return res.status(400).json({ success: false, errors: error.details });
        }
        const { user_id, payload } = value;
        const currentTime = Date.now();
        const oneMinute = 60 * 1000;
        if (!userRequests.has(user_id)) {
            userRequests.set(user_id, { accepted: [], rejected: 0 });
        }
        const userData = userRequests.get(user_id);
        userData.accepted = userData.accepted.filter(
            (timestamp) => currentTime - timestamp < oneMinute
        );
        if (userData.accepted.length >= 5) {
            userData.rejected += 1;
            return res.status(429).json({ success: false, error: "Rate limit exceeded" });
        }
        userData.accepted.push(currentTime);
        res.status(201).json({ success: true, message: "Request accepted", data: { user_id, payload }});
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};

/* GET STATS */
requestCtlr.stats = async (req, res) => {
    try {
        const stats = {};
        userRequests.forEach((value, key) => {
            stats[key] = {
                accepted_requests_current_window: value.accepted.length,
                rejected_requests: value.rejected
            };
        });
        res.json({ success: true, stats });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};

module.exports = requestCtlr;