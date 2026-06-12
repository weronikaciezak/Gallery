const mongoose = require ("mongoose");

const Schema = mongoose.Schema;

const ImageSchema = new Schema ({
    name: {type: String, maxlength: 100, required: true },
    description: { type: String, maxlength: 200 },
    path: { type: String, maxLength: 255 },
    gallery: { type: Schema.Types.ObjectId, ref: "Gallery", required: true }
}, { timestamps: true, collection: 'images' });

ImageSchema.statics.findForGallery = function(galleryId) {
    return this.find({ gallery: galleryId }).exec();
};

module.exports = mongoose.model("Image", ImageSchema);