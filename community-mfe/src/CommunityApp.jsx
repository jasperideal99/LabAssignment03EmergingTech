import { useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation, useQuery } from '@apollo/client/react';

const GET_POSTS = gql`
  query {
    getPosts {
      id
      title
      content
      category
      author
    }
  }
`;

const GET_HELP_REQUESTS = gql`
  query {
    getHelpRequests {
      id
      description
      location
      isResolved
      volunteers
      author
    }
  }
`;

const CREATE_POST = gql`
  mutation CreatePost($author: ID!, $title: String!, $content: String!, $category: String!) {
    createPost(author: $author, title: $title, content: $content, category: $category) {
      id
      title
    }
  }
`;

const CREATE_HELP_REQUEST = gql`
  mutation CreateHelpRequest($author: ID!, $description: String!, $location: String) {
    createHelpRequest(author: $author, description: $description, location: $location) {
      id
      description
    }
  }
`;

export default function CommunityApp() {
  let currentUser = null;

  try {
    currentUser = JSON.parse(localStorage.getItem('user'));
  } catch {
    currentUser = null;
  }

  const authorId = currentUser?.id || '';

  const [postForm, setPostForm] = useState({
    title: '',
    content: '',
    category: 'discussion',
  });

  const [helpForm, setHelpForm] = useState({
    description: '',
    location: '',
  });

  const [message, setMessage] = useState('');

  const { data: postsData, loading: postsLoading, refetch: refetchPosts } = useQuery(GET_POSTS);
  const { data: helpData, loading: helpLoading, refetch: refetchHelp } = useQuery(GET_HELP_REQUESTS);

  const [createPost] = useMutation(CREATE_POST);
  const [createHelpRequest] = useMutation(CREATE_HELP_REQUEST);

  const handlePostSubmit = async (e) => {
    e.preventDefault();

    if (!authorId) {
      setMessage('Please login first in the Authentication micro frontend.');
      return;
    }

    try {
      await createPost({
        variables: {
          author: authorId,
          title: postForm.title,
          content: postForm.content,
          category: postForm.category,
        },
      });

      setMessage('Post created successfully');
      setPostForm({
        title: '',
        content: '',
        category: 'discussion',
      });

      refetchPosts();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleHelpSubmit = async (e) => {
    e.preventDefault();

    if (!authorId) {
      setMessage('Please login first in the Authentication micro frontend.');
      return;
    }

    try {
      await createHelpRequest({
        variables: {
          author: authorId,
          description: helpForm.description,
          location: helpForm.location,
        },
      });

      setMessage('Help request submitted successfully');
      setHelpForm({
        description: '',
        location: '',
      });

      refetchHelp();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div
      style={{
        maxWidth: '900px',
        margin: '30px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        backgroundColor: 'white',
        color: 'black',
      }}
    >
      <h2>Community Engagement</h2>

      {currentUser ? (
        <p>
          Logged in as: <strong>{currentUser.username || currentUser.email}</strong>
        </p>
      ) : (
        <p>Please login first in the Authentication micro frontend.</p>
      )}

      {message && <p>{message}</p>}

      <div style={{ marginTop: '25px' }}>
        <h3>Create Community Post</h3>
        <form onSubmit={handlePostSubmit}>
          <input
            type="text"
            placeholder="Post title"
            value={postForm.title}
            onChange={(e) => setPostForm({ ...postForm, title: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
          />

          <textarea
            placeholder="Post content"
            value={postForm.content}
            onChange={(e) => setPostForm({ ...postForm, content: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', minHeight: '100px', boxSizing: 'border-box' }}
          />

          <select
            value={postForm.category}
            onChange={(e) => setPostForm({ ...postForm, category: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
          >
            <option value="discussion">Discussion</option>
            <option value="news">News</option>
          </select>

          <button type="submit" style={{ padding: '10px 16px' }}>
            Create Post
          </button>
        </form>
      </div>

      <div style={{ marginTop: '35px' }}>
        <h3>Create Help Request</h3>
        <form onSubmit={handleHelpSubmit}>
          <textarea
            placeholder="Describe the help request"
            value={helpForm.description}
            onChange={(e) => setHelpForm({ ...helpForm, description: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', minHeight: '100px', boxSizing: 'border-box' }}
          />

          <input
            type="text"
            placeholder="Location"
            value={helpForm.location}
            onChange={(e) => setHelpForm({ ...helpForm, location: e.target.value })}
            style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
          />

          <button type="submit" style={{ padding: '10px 16px' }}>
            Submit Help Request
          </button>
        </form>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>Community Posts</h3>
        {postsLoading ? (
          <p>Loading posts...</p>
        ) : (
          postsData?.getPosts?.map((post) => (
            <div
              key={post.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '15px',
                marginBottom: '12px',
                backgroundColor: '#f9f9f9',
              }}
            >
              <h4 style={{ marginBottom: '8px' }}>{post.title}</h4>
              <p style={{ marginBottom: '8px' }}>{post.content}</p>
              <small>Category: {post.category}</small>
            </div>
          ))
        )}
      </div>

      <div style={{ marginTop: '40px' }}>
        <h3>Help Requests</h3>
        {helpLoading ? (
          <p>Loading help requests...</p>
        ) : (
          helpData?.getHelpRequests?.map((request) => (
            <div
              key={request.id}
              style={{
                border: '1px solid #ddd',
                borderRadius: '10px',
                padding: '15px',
                marginBottom: '12px',
                backgroundColor: '#f4f8ff',
              }}
            >
              <p style={{ marginBottom: '8px' }}>{request.description}</p>
              <small>Location: {request.location || 'N/A'}</small>
              <br />
              <small>Status: {request.isResolved ? 'Resolved' : 'Open'}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}