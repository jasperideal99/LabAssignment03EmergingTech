const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const createToken = (user) => {
  return jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
};

const resolvers = {
  Query: {
    users: async () => await User.find(),
    me: async (_, __, { user }) => user
  },

  Mutation: {
    signup: async (_, { username, email, password, role }) => {
      const existingUser = await User.findOne({
        $or: [{ email }, { username }]
      });

      if (existingUser) {
        throw new Error('User already exists');
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        username,
        email,
        password: hashedPassword,
        role
      });

      const token = createToken(newUser);

      return {
        token,
        user: newUser,
        message: 'Signup successful'
      };
    },

    login: async (_, { email, password }) => {
      const user = await User.findOne({ email });

      if (!user) {
        throw new Error('User not found');
      }

      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        throw new Error('Invalid credentials');
      }

      const token = createToken(user);

      return {
        token,
        user,
        message: 'Login successful'
      };
    },

    logout: async () => {
      return {
        token: null,
        user: null,
        message: 'Logout successful'
      };
    }
  }
};

module.exports = resolvers;