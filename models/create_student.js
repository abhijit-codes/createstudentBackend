const sequelize = require("../db/db_connection");
const { DataTypes } = require("sequelize");

const User = sequelize.define("User", {
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    required: true,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
    required: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    required: true,
  },
  gender: {
    type: DataTypes.ENUM("Male", "Female"),
    allowNull: false,
    required: true,
  },
});

module.exports = User;
