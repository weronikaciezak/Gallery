const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const commentShema = new Schema({
    content: { type: String, required: true },
    author: { type: String, required: true },
    image: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
})

commentShema.statics.findForImage = function(imageId) {
    return this.find({ image: imageId })
        .sort({ createdAt: -1 })
        .exec();};

module.exports = mongoose.model("Comment", commentShema);