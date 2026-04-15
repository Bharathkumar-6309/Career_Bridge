import Role from '../models/Role.js';
import Roadmap from '../models/Roadmap.js';

// @desc    Get all roles
// @route   GET /api/roles
// @access  Public
export const getRoles = async (req, res) => {
  try {
    const roles = await Role.find({});
    res.json(roles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get roadmap for a specific role
// @route   GET /api/roadmap/:roleId
// @access  Public
export const getRoadmap = async (req, res) => {
  try {
    const roadmap = await Roadmap.findOne({ roleId: req.params.roleId });
    if (roadmap) {
      res.json(roadmap);
    } else {
      res.status(404).json({ message: 'Roadmap not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
