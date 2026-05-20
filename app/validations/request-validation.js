const Joi = require("joi");

const requestValidation = Joi.object({
    user_id: Joi.string().trim().required().messages({ "string.empty": "User ID is required" }),
    payload: Joi.required().messages({ "any.required": "Payload is required" })
});

module.exports = requestValidation;