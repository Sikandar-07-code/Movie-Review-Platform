const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');


// 1. Define Schema
const userSchema = new mongoose.Schema({
username: { type: String, required: true, unique: true },
email: { type: String, required: true, unique: true, lowercase: true },
password: { type: String, required: true },
profilePic: { type: String },
role: { type: String, enum: ['user', 'admin'], default: 'user' },
joinDate: { type: Date, default: Date.now },
watchlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Movie" }]
}, { toJSON: { virtuals: true } });


// 2. Pre-save hook → hash password before saving
userSchema.pre('save', async function(next) {
if (!this.isModified('password')) return next();
const salt = await bcrypt.genSalt(10);
this.password = await bcrypt.hash(this.password, salt);
next();
});


// 3. Method to compare password at login
userSchema.methods.comparePassword = function(candidatePassword) {
return bcrypt.compare(candidatePassword, this.password);
};


// 4. Create Model
const User = mongoose.model('User', userSchema);


module.exports = User;