import React, { useEffect, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend, Title
} from 'chart.js';
import { getDashboardStats } from '../api/services';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend, Title);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboardStats()
      .then((res) => setStats(res.data))
      .catch(() => setError('Failed to load dashboard.'));
  }, []);

  if (error) return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  if (!stats) return <div className="container mt-4">Loading dashboard...</div>;

  const statusLabels = Object.keys(stats.bookingsByStatus);
  const statusData = Object.values(stats.bookingsByStatus);

  const STATUS_COLORS = {
    CONFIRMED: '#198754', // green
    CANCELLED: '#dc3545', // red
    COMPLETED: '#6c757d', // gray
  };
  const statusColors = statusLabels.map((label) => STATUS_COLORS[label] || '#0d6efd');

  const typeLabels = Object.keys(stats.bookingsByRoomType);
  const typeData = Object.values(stats.bookingsByRoomType);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6 className="text-muted">Total Bookings</h6>
            <h3>{stats.totalBookings}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6 className="text-muted">Total Revenue</h6>
            <h3>${stats.totalRevenue.toFixed(2)}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6 className="text-muted">Confirmed</h6>
            <h3>{stats.confirmedBookings}</h3>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h6 className="text-muted">Cancelled</h6>
            <h3>{stats.cancelledBookings}</h3>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card p-3 shadow-sm">
            <h6>Bookings by Status</h6>
            <Doughnut data={{
              labels: statusLabels,
              datasets: [{ data: statusData, backgroundColor: statusColors }],
            }} />
          </div>
        </div>
        <div className="col-md-6 mb-4">
          <div className="card p-3 shadow-sm">
            <h6>Bookings by Room Type</h6>
            <Bar data={{
              labels: typeLabels,
              datasets: [{ label: 'Bookings', data: typeData, backgroundColor: '#0d6efd' }],
            }} options={{ scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } } }} />
          </div>
        </div>
      </div>
    </div>
  );
}
