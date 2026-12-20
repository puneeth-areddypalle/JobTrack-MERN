import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  status: {
    type: String,
    enum: ['Applied', 'Interview', 'Selected', 'Rejected'],
    default: 'Applied'
  },
  location: { type: String, trim: true, maxlength: 100, default: '' },
  packageLpa: { type: Number, min: 0, default: null },
  appliedDate: { type: Date, default: Date.now },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);


