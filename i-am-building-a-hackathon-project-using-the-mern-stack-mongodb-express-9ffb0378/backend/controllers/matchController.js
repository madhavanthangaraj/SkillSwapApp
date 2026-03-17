const User = require('../models/User');

// @desc Get matched users based on teach/learn skills
// Matching logic: If User A wants to learn X and User B can teach X → match
const getMatches = async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    if (!currentUser) return res.status(404).json({ message: 'User not found' });

    // Find all other users
    const allUsers = await User.find({ _id: { $ne: currentUser._id } }).select('-password');

    const matches = allUsers
      .map(otherUser => {
        // Skills the other user can teach that current user wants to learn
        const matchingTeachSkills = otherUser.teachSkills.filter(s =>
          currentUser.learnSkills.includes(s)
        );
        // Skills the other user wants to learn that current user can teach
        const matchingLearnSkills = otherUser.learnSkills.filter(s =>
          currentUser.teachSkills.includes(s)
        );
        const matchScore = matchingTeachSkills.length + matchingLearnSkills.length;

        return {
          ...otherUser.toObject(),
          matchScore,
          matchingTeachSkills,
          matchingLearnSkills,
        };
      })
      .filter(u => u.matchScore > 0)
      .sort((a, b) => b.matchScore - a.matchScore);

    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getMatches };
