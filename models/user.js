const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  number: {
    type: String,
    required: true
  },
  coursesEnrolled: [{
    courseName: {
      type: String,
      required: true
    }
  }]
});

const User = mongoose.model('User', userSchema);

module.exports = User;