const Store = require('../models/Store');
const Rating = require('../models/Rating');
const User = require('../models/User');

exports.getDashboard = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const store = await Store.findOne({ where: { ownerId } });
    if (!store) {
      return res.status(404).json({ message: "No store found for this owner." });
    }

    // List of users who have submitted ratings
    const ratings = await Rating.findAll({
      where: { storeId: store.id },
      include: [{ model: User, attributes: ['id', 'name', 'email'] }]
    });

    res.json({
      storeDetails: { name: store.name, averageRating: store.rating },
      ratings
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching owner dashboard", error: error.message });
  }
};
