import { useState } from 'react';
import { gql } from '@apollo/client';
import { useMutation } from '@apollo/client/react';

const SIGNUP = gql`
  mutation Signup($username: String!, $email: String!, $password: String!, $role: String!) {
    signup(username: $username, email: $email, password: $password, role: $role) {
      token
      message
      user {
        id
        username
        email
        role
      }
    }
  }
`;

const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      message
      user {
        id
        username
        email
        role
      }
    }
  }
`;

export default function AuthApp() {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState('');
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'resident',
  });

  const [signupUser] = useMutation(SIGNUP);
  const [loginUser] = useMutation(LOGIN);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      if (isLogin) {
        const { data } = await loginUser({
          variables: {
            email: form.email,
            password: form.password,
          },
        });

        localStorage.setItem('token', data.login.token);
        localStorage.setItem('user', JSON.stringify(data.login.user));
        setMessage(data.login.message);
      } else {
        const { data } = await signupUser({
          variables: {
            username: form.username,
            email: form.email,
            password: form.password,
            role: form.role,
          },
        });

        localStorage.setItem('token', data.signup.token);
        localStorage.setItem('user', JSON.stringify(data.signup.user));
        setMessage(data.signup.message);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setMessage('Logout successful');
  };

  let savedUser = null;
  try {
    savedUser = JSON.parse(localStorage.getItem('user'));
  } catch {
    savedUser = null;
  }

  return (
    <div
      style={{
        maxWidth: '500px',
        margin: '30px auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '12px',
        backgroundColor: 'white',
        color: 'black',
      }}
    >
      <h2>{isLogin ? 'Login' : 'Signup'}</h2>

      <button type="button" onClick={() => setIsLogin(!isLogin)} style={{ marginBottom: '15px' }}>
        Switch to {isLogin ? 'Signup' : 'Login'}
      </button>

      <form onSubmit={handleSubmit}>
        {!isLogin && (
          <>
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
            />

            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
            >
              <option value="resident">Resident</option>
              <option value="business_owner">Business Owner</option>
              <option value="community_organizer">Community Organizer</option>
            </select>
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{ width: '100%', padding: '10px', marginBottom: '10px', boxSizing: 'border-box' }}
        />

        <button type="submit" style={{ padding: '10px 16px', marginRight: '10px' }}>
          {isLogin ? 'Login' : 'Signup'}
        </button>

        <button type="button" onClick={handleLogout} style={{ padding: '10px 16px' }}>
          Logout
        </button>
      </form>

      {message && <p style={{ marginTop: '15px' }}>{message}</p>}

      {savedUser && (
        <div style={{ marginTop: '20px', padding: '12px', background: '#f6f6f6', borderRadius: '10px' }}>
          <h4>Current User</h4>
          <p><strong>Username:</strong> {savedUser.username}</p>
          <p><strong>Email:</strong> {savedUser.email}</p>
          <p><strong>Role:</strong> {savedUser.role}</p>
          <p><strong>ID:</strong> {savedUser.id}</p>
        </div>
      )}
    </div>
  );
}