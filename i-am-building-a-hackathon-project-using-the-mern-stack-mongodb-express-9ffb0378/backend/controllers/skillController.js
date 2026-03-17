const Skill = require('../models/Skill');

// @desc Get skills (optionally filter by user)
const getSkills = async (req, res) => {
  try {
    const filter = req.query.userId ? { user: req.query.userId } : {};
    const skills = await Skill.find(filter).populate('user', 'name');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Add a skill
const addSkill = async (req, res) => {
  try {
    const skill = await Skill.create({ ...req.body, user: req.user._id });
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc Delete a skill
const deleteSkill = async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) return res.status(404).json({ message: 'Skill not found' });
    if (skill.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await skill.deleteOne();
    res.json({ message: 'Skill removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSkills, addSkill, deleteSkill };
