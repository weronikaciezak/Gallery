const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const gallerySchema = new Schema({
  name: { type: String, required: true },
  description: { type: String },
  owner: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true, collection: 'galleries' });

gallerySchema.statics.findForUser = function(user) {
  const isAdmin = user && user.username === "admin";
  const query = isAdmin ? {} : { owner: user._id };

  return this.find(query)
      .populate("owner")
      .sort({ name: 1 })
      .exec();
};

module.exports = mongoose.model('Gallery', gallerySchema);

