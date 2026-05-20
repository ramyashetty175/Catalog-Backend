const Joi = require("joi");

const productValidation = Joi.object({
    name: Joi.string().trim().required().messages({ "string.empty": "Product name is required" }),
    sku: Joi.string().trim().required().messages({ "string.empty": "SKU is required" }),
    image_urls: Joi.array().items( Joi.string().uri({ scheme: ["http", "https"] }).max(2048)).max(20).optional(),
    video_urls: Joi.array().items( Joi.string().uri({ scheme: ["http", "https"] }).max(2048)).max(20).optional()
});

module.exports = productValidation;