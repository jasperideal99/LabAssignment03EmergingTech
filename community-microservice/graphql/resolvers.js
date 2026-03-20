const CommunityPost = require('../models/CommunityPost');
const HelpRequest = require('../models/HelpRequest');

const resolvers = {
  Query: {
    getPosts: async () => await CommunityPost.find().sort({ createdAt: -1 }),
    getHelpRequests: async () => await HelpRequest.find().sort({ createdAt: -1 })
  },

  Mutation: {
    createPost: async (_, { author, title, content, category, aiSummary }) => {
      const post = await CommunityPost.create({
        author,
        title,
        content,
        category,
        aiSummary,
        updatedAt: new Date()
      });
      return post;
    },

    createHelpRequest: async (_, { author, description, location }) => {
      const request = await HelpRequest.create({
        author,
        description,
        location,
        updatedAt: new Date()
      });
      return request;
    },

    volunteerForHelp: async (_, { requestId, userId }) => {
      const request = await HelpRequest.findById(requestId);

      if (!request) {
        throw new Error('Help request not found');
      }

      if (!request.volunteers.includes(userId)) {
        request.volunteers.push(userId);
      }

      request.updatedAt = new Date();
      await request.save();

      return request;
    },

    resolveHelpRequest: async (_, { requestId }) => {
      const request = await HelpRequest.findById(requestId);

      if (!request) {
        throw new Error('Help request not found');
      }

      request.isResolved = true;
      request.updatedAt = new Date();
      await request.save();

      return request;
    }
  }
};

module.exports = resolvers;