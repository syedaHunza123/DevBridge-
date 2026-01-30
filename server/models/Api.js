const mongoose = require('mongoose');

const apiSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    endpoint: { type: String, required: true },
    method: {
        type: String,
        required: true,
        enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
    },
    inputExample: { type: String },
    outputExample: { type: String },
    documentation: { type: String },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    reviews: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review'
    }],
    averageRating: { type: Number, default: 0 },
    isApproved: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Api', apiSchema);
