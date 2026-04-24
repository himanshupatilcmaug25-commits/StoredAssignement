const User = require('../models/User');
const Store = require('../models/Store');
const Rating = require('../models/Rating');
const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();

    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats", error: error.message });
  }
};

exports.addUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await User.create({ name, email, password: hashedPassword, address, role });
    res.status(201).json({ message: "User created successfully", user: { id: newUser.id, name, email, role } });
  } catch (error) {
    res.status(500).json({ message: "Error creating user", error: error.message });
  }
};

exports.addStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    // ensure owner is store owner
    const owner = await User.findByPk(ownerId);
    if (!owner || owner.role !== 'Store Owner') {
      return res.status(400).json({ message: "Valid Store Owner ID required." });
    }
    const newStore = await Store.create({ name, email, address, ownerId });
    res.status(201).json({ message: "Store created successfully", store: newStore });
  } catch (error) {
    res.status(500).json({ message: "Error creating store", error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const { search = '', sort = 'name', order = 'ASC' } = req.query;
    
    // Admin and Normal users requested for this view, but requirement says details of all users.
    // Let's allow returning all
    const users = await User.findAll({
      attributes: { exclude: ['password'] },
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } },
          { role: { [Op.like]: `%${search}%` } }
        ]
      },
      order: [[sort, order]]
    });
    
    // For store owners, we calculate rating inline or fetch their stores..
    // Requirement: If user is Store Owner, their Rating should also be displayed
    // Let's fetch stores to get their ratings, then map
    const result = await Promise.all(users.map(async (user) => {
      const uJson = user.toJSON();
      if (uJson.role === 'Store Owner') {
        const store = await Store.findOne({ where: { ownerId: user.id } });
        uJson.storeRating = store ? store.rating : null;
      }
      return uJson;
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching users", error: error.message });
  }
};

exports.getStores = async (req, res) => {
  try {
    const { search = '', sort = 'name', order = 'ASC' } = req.query;
    const stores = await Store.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      },
      order: [[sort, order]]
    });
    res.json(stores);
  } catch (error) {
    res.status(500).json({ message: "Error fetching stores", error: error.message });
  }
};
