/** The parts of a user that their own browser may see. */
module.exports = u => ({
    id: u._id, name: u.name, email: u.email, username: u.username, role: u.role, createdAt: u.createdAt,
    hasPassword: !!u.passwordHash, hasGoogle: !!u.googleId, mustChangePassword: !!u.mustChangePassword
});
