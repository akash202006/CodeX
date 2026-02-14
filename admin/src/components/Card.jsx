import React from 'react';

export default function Card({ title, value }) {
  return (
    <div style={{ border: '1px solid #eee', borderRadius: 12, padding: 16, background: '#fff' }}>
      <p style={{ margin: 0, color: '#666' }}>{title}</p>
      <h2 style={{ margin: '8px 0 0', color: '#111' }}>{value}</h2>
    </div>
  );
}
