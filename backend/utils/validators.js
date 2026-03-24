const mongoose = require("mongoose");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isValidEmail = (email) => emailRegex.test(String(email).toLowerCase());

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

module.exports = {
  isValidEmail,
  isValidObjectId
};
