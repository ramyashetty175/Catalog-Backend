const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

const port = process.env.PORT || 3025;


/* CONTROLLERS */
const productCtlr = require('./app/controllers/product-controller');
const requestCtlr = require('./app/controllers/request-controller');


/* PRODUCT ROUTES */
app.post('/products', productCtlr.create);
app.get('/products', productCtlr.list);
app.get('/products/:id', productCtlr.show);
app.post('/products/:id/media', productCtlr.addMedia);


/* REQUEST ROUTES */
app.post('/request', requestCtlr.create);
app.get('/stats', requestCtlr.stats);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});