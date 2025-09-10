

import React from 'react';

export default function SocialLayout({
  children,
  users,
  posts,
}: {
  children: React.ReactNode;
  users: React.ReactNode;
  posts: React.ReactNode;
}) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '16px', padding: '20px' }}>
      <div>{users}</div>
      <div>{posts}</div>
      {children}
    </div>
  );
}
