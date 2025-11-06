import mongoose from 'mongoose'

const EmailSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  from: { type: String, required: true },
  to: { type: String },
  subject: { type: String, default: '' },
  body: { type: String, default: '' },
  isSpam: { type: Boolean, default: false },
}, { timestamps: true })

const Email = mongoose.model('Email', EmailSchema)
export default Email

