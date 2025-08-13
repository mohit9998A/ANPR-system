const mongoose = require('mongoose');

const TollBoothSchema = new mongoose.Schema({
  name: { type: String, required: true },
  code: { type: String, required: true, unique: true }, 
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0,0] } // [lng, lat]
  },
  address: String,
  operator: String,
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

TollBoothSchema.index({ location: '2dsphere' });
TollBoothSchema.index({ code: 1 });

module.exports = mongoose.model('TollBooth', TollBoothSchema);
