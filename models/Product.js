const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: String,
    type: String,
    category: String,
    description: String,
    image: String,
    link: String
});

module.exports = mongoose.model('Product', productSchema);
