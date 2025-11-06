import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
  walletAddress: { type: String, required: true, unique: true, index: true },
  tempEmailAddress: { type: String },
}, { timestamps: true })

UserSchema.pre('save', function (next) {
  if (this.walletAddress) this.walletAddress = this.walletAddress.toLowerCase()
  next()
})

const User = mongoose.model('User', UserSchema)
export default User

