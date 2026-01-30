const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Api = require('../models/Api');
const Collaboration = require('../models/Collaboration');
const { protect, authorize } = require('../middleware/auth');

// @desc    Update profile
// @route   PUT /api/users/profile
// @access  Private
router.put('/profile', protect, async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.name = req.body.name || user.name;
        user.skills = req.body.skills || user.skills;
        user.github = req.body.github || user.github;
        user.bio = req.body.bio || user.bio;
        user.avatar = req.body.avatar || user.avatar;

        if (req.body.password) {
            user.password = req.body.password;
        }

        const updatedUser = await user.save();
        res.json({
            _id: updatedUser._id,
            name: updatedUser.name,
            email: updatedUser.email,
            role: updatedUser.role,
            skills: updatedUser.skills,
            github: updatedUser.github,
            bio: updatedUser.bio,
            avatar: updatedUser.avatar
        });
    } else {
        res.status(404).json({ message: 'User not found' });
    }
});

// @desc    Get dashboard stats
// @route   GET /api/users/dashboard
// @access  Private
router.get('/dashboard', protect, async (req, res) => {
    try {
        const userApis = await Api.find({ owner: req.user._id });
        const userCollabs = await Collaboration.find({ owner: req.user._id });

        // For consumer: get APIs they reviewed or applications sent
        // For admin: get total system stats
        let stats = {
            totalApis: userApis.length,
            totalCollaborations: userCollabs.length,
        };

        if (req.user.role === 'Admin') {
            const allUsers = await User.countDocuments();
            const allApis = await Api.countDocuments();
            stats.adminStats = {
                allUsers,
                allApis
            };
        }

        res.json(stats);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
