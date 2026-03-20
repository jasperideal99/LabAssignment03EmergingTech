import React from 'react';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import CommunityApp from './CommunityApp.jsx';

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'http://localhost:4002/graphql',
  }),
  cache: new InMemoryCache(),
});

export default function RemoteCommunityApp() {
  return (
    <ApolloProvider client={client}>
      <CommunityApp />
    </ApolloProvider>
  );
}