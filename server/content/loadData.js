/**
 * Reads the curriculum constants out of client/data.js (the single source of truth
 * shared with the browser): the file runs inside a function that returns the needed names.
 */
const fs = require('fs');
const path = require('path');

function loadDataFile() {
    const dataPath = path.join(__dirname, '../../client/data.js');
    const content = fs.readFileSync(dataPath, 'utf8');
    const fn = new Function(content + `
        return {
            PHASES, SKILL_QUIZZES, MOCK_INTERVIEWS, MOCK_CASES, CORE_SKILLS, AI_SKILLS, WEEK_PRACTICE
        };
    `);
    return fn();
}

function loadAnswers() {
    return JSON.parse(fs.readFileSync(path.join(__dirname, 'answers.json'), 'utf8'));
}

module.exports = { loadDataFile, loadAnswers };
