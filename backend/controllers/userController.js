const Store = require('../models/Store');
const Rating = require('../models/Rating');
const { Op } = require('sequelize');

exports.getStores = async (req, res) => {
  try {
    const { search = '', sort = 'name', order = 'ASC' } = req.query;
    const userId = req.user.id;

    // Fetch stores
    const stores = await Store.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.like]: `%${search}%` } },
          { address: { [Op.like]: `%${search}%` } }
        ]
      },
      order: [[sort, order]]
    });

    // For each store, find if the current user has rated it
    const result = await Promise.all(stores.map(async (store) => {
      const sJson = store.toJSON();
      const userRating = await Rating.findOne({ where: { storeId: store.id, userId } });
      sJson.userSubmittedRating = userRating ? userRating.score : null;
      return sJson;
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching stores", error: error.message });
  }
};

exports.submitRating = async (req, res) => {
  try {
    const { storeId, score } = req.body;
    const userId = req.user.id;

    if (score < 1 || score > 5) {
      return res.status(400).json({ message: "Score must be between 1 and 5." });
    }

    let rating = await Rating.findOne({ where: { storeId, userId } });
    if (rating) {
      // Modify existing rating
      rating.score = score;
      await rating.save();
    } else {
      // Submit new rating
      rating = await Rating.create({ storeId, userId, score });
    }

    // Update Store average rating
    const allRatings = await Rating.findAll({ where: { storeId } });
    const avg = allRatings.reduce((acc, curr) => acc + curr.score, 0) / allRatings.length;
    await Store.update({ rating: avg }, { where: { id: storeId } });

    res.json({ message: "Rating submitted successfully", rating });
  } catch (error) {
    res.status(500).json({ message: "Error submitting rating", error: error.message });
  }
};
