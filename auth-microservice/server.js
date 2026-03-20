require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { ApolloServer } = require('@apollo/server');
const { expressMiddleware } = require('@as-integrations/express5');

const typeDefs = require('./graphql/typeDefs');
const resolvers = require('./graphql/resolvers');

const startServer = async () => {
  const app = express();
  app.use(cors());
  app.use(express.json());

  await connectDB();

  const server = new ApolloServer({
    typeDefs,
    resolvers
  });

  await server.start();

  app.use('/graphql', expressMiddleware(server));

  const PORT = process.env.PORT || 4002;
  app.listen(PORT, () => {
    console.log(`Community microservice running on http://localhost:${PORT}/graphql`);
  });
};

startServer();