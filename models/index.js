const sequelize = require('../config/database');
const User = require('./User');
const House = require('./House');

// Associations
User.hasMany(House, { foreignKey: 'sellerId', as: 'houses' });
House.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

module.exports = {
  sequelize,
  User,
  House,
};
