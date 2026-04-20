import mongoose from 'mongoose';

const offerSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  discountInfo: {
    type: String, // e.g. "20% OFF", "BUY 1 GET 1"
    required: true
  },
  image: {
    type: String, // URL of the uploaded image
    required: false
  },
  validUntil: {
    type: Date,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

const Offer = mongoose.model('Offer', offerSchema);

export default Offer;
