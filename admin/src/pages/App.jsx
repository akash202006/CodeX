import React, { useEffect, useState } from 'react';
import Card from '../components/Card';

export default function App() {
  const [data, setData] = useState({ totalUsers: 0, activeWorkers: 0, totalBookings: 0, platformEarnings: 0 });
  const [commission, setCommission] = useState(15);

  useEffect(() => {
    setData({ totalUsers: 1024, activeWorkers: 286, totalBookings: 4568, platformEarnings: 120430 });
  }, []);

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', background: '#f5f5f5', minHeight: '100vh', padding: 24 }}>
      <h1 style={{ color: '#E53935' }}>LabourGo Admin Panel</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
        <Card title="Total Users" value={data.totalUsers} />
        <Card title="Active Workers" value={data.activeWorkers} />
        <Card title="Total Bookings" value={data.totalBookings} />
        <Card title="Platform Earnings" value={`₹${data.platformEarnings}`} />
      </div>

      <section style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: 16 }}>
        <h3>Worker Verification Queue</h3>
        <p>Suresh Kumar - Plumber - Pending</p>
        <button>Approve</button> <button>Reject</button>
      </section>

      <section style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: 16 }}>
        <h3>Commission Settings</h3>
        <input type="number" value={commission} onChange={(e) => setCommission(e.target.value)} />
        <button style={{ marginLeft: 8 }}>Save %</button>
      </section>

      <section style={{ marginTop: 24, background: '#fff', borderRadius: 12, padding: 16 }}>
        <h3>Disputes & Notifications</h3>
        <p>Manage disputes and broadcast push notifications to all users.</p>
      </section>
    </div>
  );
}
