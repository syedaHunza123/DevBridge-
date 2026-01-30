const Collaboration = require('../models/Collaboration');

// @desc    Create a collaboration post
// @route   POST /api/collaborations
// @access  Private (Developer/Admin)
exports.createPost = async (req, res) => {
    const { title, description, tags } = req.body;

    try {
        const post = await Collaboration.create({
            title,
            description,
            tags,
            owner: req.user._id
        });

        res.status(201).json(post);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all collaboration posts
// @route   GET /api/collaborations
// @access  Public
exports.getPosts = async (req, res) => {
    try {
        const posts = await Collaboration.find({ status: 'open' }).populate('owner', 'name');
        res.json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Apply for collaboration
// @route   POST /api/collaborations/:id/apply
// @access  Private
exports.applyForPost = async (req, res) => {
    const { message } = req.body;

    try {
        const post = await Collaboration.findById(req.params.id);

        if (post) {
            const alreadyApplied = post.applicants.find(
                (a) => a.user.toString() === req.user._id.toString()
            );

            if (alreadyApplied) {
                return res.status(400).json({ message: 'Already applied' });
            }

            post.applicants.push({
                user: req.user._id,
                message
            });

            await post.save();
            res.status(200).json({ message: 'Application sent' });
        } else {
            res.status(404).json({ message: 'Collaboration post not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
