import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { ApolloProvider } from '@apollo/client/react';
import AuthApp from './AuthApp.jsx';

const client = new ApolloClient({
  link: new HttpLink({
    uri: 'http://localhost:4001/graphql',
  }),
  cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <AuthApp />
    </ApolloProvider>
  </React.StrictMode>
);