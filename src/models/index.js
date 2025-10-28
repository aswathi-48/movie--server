
// const sequelize = require('../config/db');
// const EntryModel = require('./entry');
// const UserModel = require('./user');

// const Entry = EntryModel(sequelize);
// const User = UserModel(sequelize);

// module.exports = { sequelize, Entry, User  };
const { Sequelize, DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const EntryModel = require('./entry');
const UserModel = require('./user');

const Entry = EntryModel(sequelize, DataTypes);
const User = UserModel(sequelize, DataTypes);

module.exports = { sequelize, Entry, User };
