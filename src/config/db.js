const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../../movie_manager.sqlite'), // database file
  logging: false
});

module.exports = sequelize;
