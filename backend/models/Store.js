const { sequelize, DataTypes } = require('../config/db');
const User = require('./User');

const Store = sequelize.define('Store', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
    },
  },
  address: {
    type: DataTypes.STRING(400),
    allowNull: false,
  },
  rating: {
    type: DataTypes.FLOAT,
    allowNull: false,
    defaultValue: 0.0,
  },
});

// A Store belongs to a User (Store Owner)
Store.belongsTo(User, { as: 'owner', foreignKey: 'ownerId' });
User.hasMany(Store, { foreignKey: 'ownerId' });

module.exports = Store;
