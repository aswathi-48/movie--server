const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  return sequelize.define('Entry', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    type: { type: DataTypes.ENUM('Movie', 'TV Show'), allowNull: false },
    director: { type: DataTypes.STRING },
    budget: { type: DataTypes.STRING },
    location: { type: DataTypes.STRING },
    duration: { type: DataTypes.STRING },
    year: { type: DataTypes.STRING },
    notes: { type: DataTypes.TEXT },
    posterUrl: { type: DataTypes.STRING },
  }, { timestamps: true });
};
