import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalProducts: 0,
    unreadOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: `Bearer ${token}` };

      const [ordersRes, productsRes, unreadRes] = await Promise.all([
        axios.get('/api/orders', { headers }),
        axios.get('/api/products', { headers }),
        axios.get('/api/orders/stats/unread', { headers }),
      ]);

      const orders = ordersRes.data.orders || [];
      setStats({
        totalOrders: orders.length,
        pendingOrders: orders.filter((o) => o.status === 'pending').length,
        totalProducts: productsRes.data.total || 0,
        unreadOrders: unreadRes.data.unreadCount || 0,
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="container">
        <h1>Admin Dashboard</h1>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Products</h3>
            <p className="stat-number">{stats.totalProducts}</p>
            <Link to="/admin/products" className="stat-link">
              Manage Products →
            </Link>
          </div>
          <div className="stat-card">
            <h3>Total Orders</h3>
            <p className="stat-number">{stats.totalOrders}</p>
            <Link to="/admin/orders" className="stat-link">
              View Orders →
            </Link>
          </div>
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <p className="stat-number">{stats.pendingOrders}</p>
            <Link to="/admin/orders?status=pending" className="stat-link">
              View Pending →
            </Link>
          </div>
          <div className="stat-card highlight">
            <h3>Unread Orders</h3>
            <p className="stat-number">{stats.unreadOrders}</p>
            {stats.unreadOrders > 0 && <span className="badge">New!</span>}
            <Link to="/admin/orders" className="stat-link">
              View Orders →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

