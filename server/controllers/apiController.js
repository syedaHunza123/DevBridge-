const Api = require('../models/Api');
const Review = require('../models/Review');

// @desc    Publish a new API
// @route   POST /api/apis
// @access  Private (Developer/Admin)
exports.publishApi = async (req, res) => {
    const { title, category, endpoint, method, inputExample, outputExample, documentation } = req.body;

    try {
        const api = await Api.create({
            title,
            category,
            endpoint,
            method,
            inputExample,
            outputExample,
            documentation,
            owner: req.user._id
        });

        res.status(201).json(api);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all APIs
// @route   GET /api/apis
// @access  Public
exports.getApis = async (req, res) => {
    try {
        const apis = await Api.find({ isApproved: true }).populate('owner', 'name');
        res.json(apis);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single API
// @route   GET /api/apis/:id
// @access  Public
exports.getApiById = async (req, res) => {
    try {
        const api = await Api.findById(req.params.id).populate('owner', 'name').populate('reviews');
        if (api) {
            res.json(api);
        } else {
            res.status(404).json({ message: 'API not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add review to API
// @route   POST /api/apis/:id/reviews
// @access  Private
exports.createApiReview = async (req, res) => {
    const { rating, comment } = req.body;

    try {
        const api = await Api.findById(req.params.id);

        if (api) {
            const alreadyReviewed = await Review.findOne({
                apiId: req.params.id,
                userId: req.user._id
            });

            if (alreadyReviewed) {
                return res.status(400).json({ message: 'API already reviewed' });
            }

            const review = await Review.create({
                apiId: req.params.id,
                userId: req.user._id,
                rating: Number(rating),
                comment
            });

            api.reviews.push(review._id);

            // Re-calculate average rating
            const reviews = await Review.find({ apiId: req.params.id });
            api.averageRating = reviews.reduce((acc, item) => item.rating + acc, 0) / reviews.length;

            await api.save();
            res.status(201).json({ message: 'Review added' });
        } else {
            res.status(404).json({ message: 'API not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
