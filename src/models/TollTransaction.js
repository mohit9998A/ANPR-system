const mongoose = require('mongoose');

const TollTransactionSchema = new mongoose.Schema({
  vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
  tollBooth: { type: mongoose.Schema.Types.ObjectId, ref: 'TollBooth', required: true },
  plateNumber: { type: String, required: true, uppercase: true }, 
  vehicleType: { type: String, enum: ['car','truck','bike','bus','other'] },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['cash','card','wallet','upi','auto'], default: 'auto' },
  status: { type: String, enum: ['completed','failed','pending'], default: 'completed' },
  recordedAt: { type: Date, default: Date.now }, 
  createdAt: { type: Date, default: Date.now }
});

TollTransactionSchema.index({ recordedAt: -1 });
TollTransactionSchema.index({ plateNumber: 1 });
TollTransactionSchema.index({ tollBooth: 1, recordedAt: -1 });

module.exports = mongoose.model('TollTransaction', TollTransactionSchema);
