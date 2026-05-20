const products = require("../models/product-model");
const productValidation = require("../validations/product-validation");

const productCtlr = {};

/* PRODUCT CREATE */
productCtlr.create = async (req, res) => {
    try {
        const { error, value } = productValidation.validate(req.body, { abortEarly: false });
        if (error) {
            return res.status(400).json({ success: false, errors: error.details });
        }
        const productExists = products.find((product) => product.sku === value.sku);
        if (productExists) {
            return res.status(409).json({ success: false, error: "SKU already exists" });
        }
        const newProduct = {
            id: Date.now().toString(),
            name: value.name,
            sku: value.sku,
            image_urls: value.image_urls || [],
            video_urls: value.video_urls || [],
            created_at: new Date()
        };
        products.push(newProduct);
        res.status(201).json({ success: true, message: "Product created successfully", product: newProduct });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};

/* PRODUCT LIST */
productCtlr.list = async (req, res) => {
    try {
        const limit = Number(req.query.limit) || 10;
        const offset = Number(req.query.offset) || 0;
        const paginatedProducts = products
            .slice(offset, offset + limit)
            .map((product) => ({
                id: product.id,
                name: product.name,
                sku: product.sku,
                image_count: product.image_urls.length,
                video_count: product.video_urls.length,
                thumbnail_url: product.image_urls[0] || null,
                created_at: product.created_at
            }));
        res.json({
            success: true,
            total: products.length,
            limit,
            offset,
            products: paginatedProducts
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};


/* PRODUCT DETAIL */
productCtlr.show = async (req, res) => {
    try {
        const product = products.find((product) => product.id === req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, error: "Product not found" });
        }
        res.json({ success: true, product });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};

/* ADD PRODUCT MEDIA */
productCtlr.addMedia = async (req, res) => {
    try {
        const product = products.find((product) => product.id === req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, error: "Product not found" });
        }
        const { image_urls, video_urls } = req.body;
        if (
            (!image_urls || image_urls.length === 0) &&
            (!video_urls || video_urls.length === 0)
        ) {
            return res.status(400).json({ success: false, error: "At least one image_urls or video_urls is required" });
        }
        if (image_urls) {
            product.image_urls.push(...image_urls);
        }
        if (video_urls) {
            product.video_urls.push(...video_urls);
        }
        res.json({ success: true, message: "Media added successfully", product });
    } catch (err) {
        console.log(err);
        res.status(500).json({ success: false, error: "Something went wrong!!!" });
    }
};

module.exports = productCtlr;