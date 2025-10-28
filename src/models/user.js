// const { DataTypes } = require('sequelize');
// module.exports = (sequelize) => {
//   return sequelize.define('User', {
//     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
//     email: { type: DataTypes.STRING, unique: true, allowNull: false },
//     passwordHash: { type: DataTypes.STRING, allowNull: false },
//     name: { type: DataTypes.STRING, allowNull: true },
//   }, { timestamps: true });
// };

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define(
    "User",
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING, allowNull: true },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      passwordHash: { type: DataTypes.STRING, allowNull: false },
    },
    { timestamps: true }
  );

  return User;
};