import mongoose from 'mongoose';

const contentSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  type: {
    type: String,
    enum: ['text', 'image', 'json', 'boolean', 'number'],
    default: 'text'
  }
}, { timestamps: true });

const Content = mongoose.model('Content', contentSchema);

export default Content;
