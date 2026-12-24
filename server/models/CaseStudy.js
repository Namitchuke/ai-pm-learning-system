const mongoose = require('mongoose');

const caseStudySchema = new mongoose.Schema({
    title: { type: String, required: true },
    desc: { type: String, required: true },
    co: { type: String, required: true },
    cat: { type: String, required: true },
    level: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    hint: { type: String, default: '' },
    solution: { type: String, default: '' },
    was: { type: String }, // the first wording of a reworded title; people's ticks are saved under it
    videoUrl: { type: String, default: '' },
    editedAt: { type: Date } // set by the admin editor; the startup sync leaves edited items alone
});

module.exports = mongoose.model('CaseStudy', caseStudySchema);
