const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    googleId: { type: String, sparse: true, unique: true },
    username: { type: String, required: true, unique: true, trim: true, minlength: 3 },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    emailVerified: { type: Boolean, default: false }, // only Google sign-in proves this today
    passwordHash: { type: String }, // absent for Google-only users
    mustChangePassword: { type: Boolean, default: false }, // set when an admin resets the password
    sessionVersion: { type: Number, default: 0 }, // raising it signs the user out everywhere
    role: { type: String, enum: ['learner', 'admin'], default: 'learner' },
    studyRole: { type: String, enum: ['AI PM', 'Data Analyst', 'SD'], default: 'AI PM' },
    lastLoginAt: { type: Date },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
