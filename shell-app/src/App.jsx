import React, { Suspense } from 'react';

const RemoteAuthApp = React.lazy(() => import('auth_mfe/RemoteAuthApp'));
const RemoteCommunityApp = React.lazy(() => import('community_mfe/RemoteCommunityApp'));

export default function App() {
  return (
    <div style={{ padding: '20px', backgroundColor: '#f5f5f5', minHeight: '100vh', color: 'black' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Community Engagement System
      </h1>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ border: '2px solid red', padding: '10px', marginBottom: '30px', background: 'white' }}>
          <h2>Authentication Module Container</h2>
          <Suspense fallback={<div>Loading Authentication Module...</div>}>
            <RemoteAuthApp />
          </Suspense>
        </div>

        <div style={{ border: '2px solid blue', padding: '10px', background: 'white' }}>
          <h2>Community Module Container</h2>
          <Suspense fallback={<div>Loading Community Module...</div>}>
            <RemoteCommunityApp />
          </Suspense>
        </div>
      </div>
    </div>
  );
}