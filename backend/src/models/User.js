const mongoose = require('mongoose')

const UserSchema = new mongoose.Schema({

    username: { type: String, required: true },
    age: { type: Number, required: true },
    hobbies: { type: [String], required: true },
    friends: { type: [mongoose.Schema.Types.ObjectId], ref: 'users', default: [] },
    popularityScore: { type: Number, default: 0 }
}, { timestamps: true })

module.exports = mongoose.model('users', UserSchema)