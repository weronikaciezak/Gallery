const mongoose = require('mongoose');
const Schema =  mongoose.Schema;

const userSchema = new Schema({
  first_name: { type: String, required: true, maxlength: 100 },
  last_name:  { type: String, required: true, maxlength: 100 },
  username:   { type: String, required: true, unique: true, maxlength: 100 },
  password:   { type: String, required: true, minlength: 8 },
  picture_path: { type: String, maxLength: 255 },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

