const mongoose = require('mongoose');

const mockInterviewSchema = new mongoose.Schema({
    co: { type: String, required: true },
    cat: { type: String, required: true },
    level: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    role: { type: String, required: true },
    q: { type: String, required: true },
    flow: { type: String, required: true },   // approach outline
    hint: { type: String, default: '' },
    solution: { type: String, default: '' },  // model answer
    was: { type: String }, // the first wording of a reworded question; people's ticks are saved under it
    videoUrl: { type: String, default: '' },
    editedAt: { type: Date } // set by the admin editor; the startup sync leaves edited items alone
});

module.exports = mongoose.model('MockInterview', mockInterviewSchema);
