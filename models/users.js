const mongoose = require("mongoose");

let userSchima = mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 10,
    trim: true,
  },
  lastName: {
    type: String,
    required: true,
    minLength: 6,
    maxLength: 15,
    trim: true,
  },
});

let Users = mongoose.model("Users", userSchima);

module.exports = Users;
