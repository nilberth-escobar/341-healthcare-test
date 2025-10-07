// config/passport.js
const passport = require('passport');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;
const GitHubStrategy = require('passport-github2').Strategy;
const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const Patient = require('../models/patientModel');

const opts = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.JWT_SECRET,
};

passport.use(new JwtStrategy(opts, async (jwt_payload, done) => {
  try {
    const user = await User.findById(jwt_payload.id);
    if (user) {
      return done(null, user);
    }
    return done(null, false);
  } catch (err) {
    return done(err, false);
  }
}));

passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: 'http://localhost:3000/auth/github/callback',
}, async (accessToken, refreshToken, profile, done) => {
  try {
    let user = await User.findOne({ email: profile.emails[0].value });
    if (!user) {
      const dummyPassword = await bcrypt.hash('githubuser', 10);
      const patient = await Patient.create({
        name: profile.displayName || profile.username,
        dateOfBirth: new Date(),
        contactInfo: profile.username,
        address: 'Unknown',
        medicalHistory: [],
      });
      user = await User.create({
        email: profile.emails[0].value,
        password: dummyPassword,
        role: 'patient',
        profileId: patient._id,
      });
    }
    return done(null, user);
  } catch (err) {
    return done(err);
  }
}));

module.exports = passport;