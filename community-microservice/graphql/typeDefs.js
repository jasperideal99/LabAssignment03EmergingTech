const typeDefs = `#graphql
  type CommunityPost {
    id: ID!
    author: ID!
    title: String!
    content: String!
    category: String!
    aiSummary: String
    createdAt: String
    updatedAt: String
  }

  type HelpRequest {
    id: ID!
    author: ID!
    description: String!
    location: String
    isResolved: Boolean
    volunteers: [ID]
    createdAt: String
    updatedAt: String
  }

  type Query {
    getPosts: [CommunityPost]
    getHelpRequests: [HelpRequest]
  }

  type Mutation {
    createPost(author: ID!, title: String!, content: String!, category: String!, aiSummary: String): CommunityPost
    createHelpRequest(author: ID!, description: String!, location: String): HelpRequest
    volunteerForHelp(requestId: ID!, userId: ID!): HelpRequest
    resolveHelpRequest(requestId: ID!): HelpRequest
  }
`;

module.exports = typeDefs;