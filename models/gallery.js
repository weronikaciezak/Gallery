const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const gallerySchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  owner: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { date: true, collection: 'galleries' });

module.exports = mongoose.model('Gallery', gallerySchema);

