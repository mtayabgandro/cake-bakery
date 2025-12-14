import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import './AdminOrders.css';

const AdminOrders = () => {
  const [searchParams] = useSearchParams();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get('status') || '');

  useEffect(() => {
    fetchOrders();
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 30000); // Poll every 30 seconds
    return () => clearInterval(interval);
  }, [selectedStatus]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem('token');
      const url = selectedStatus
        ? `/api/orders?status=${selectedStatus}`
        : '/api/orders';
      const response = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(response.data.orders || []);
    } catch (error) {
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/orders/stats/unread', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUnreadCount(response.data.unreadCount || 0);
    } catch (error) {
      console.error('Failed to fetch unread count');
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `/api/orders/${orderId}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success('Order status updated');
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order status');
    }
  };

  const handleMarkAsRead = async (orderId) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `/api/orders/${orderId}/read`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchOrders();
      fetchUnreadCount();
    } catch (error) {
      console.error('Failed to mark as read');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: '#ffc107',
      confirmed: '#17a2b8',
      preparation: '#007bff',
      delivered: '#28a745',
    };
    return colors[status] || '#666';
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="admin-orders">
      <div className="container">
        <div className="page-header">
          <h1>Order Management</h1>
          {unreadCount > 0 && (
            <span className="unread-badge">New Orders: {unreadCount}</span>
          )}
        </div>

        <div className="filters">
          <button
            className={`filter-btn ${selectedStatus === '' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('')}
          >
            All
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('pending')}
          >
            Pending
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'confirmed' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('confirmed')}
          >
            Confirmed
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'preparation' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('preparation')}
          >
            Preparation
          </button>
          <button
            className={`filter-btn ${selectedStatus === 'delivered' ? 'active' : ''}`}
            onClick={() => setSelectedStatus('delivered')}
          >
            Delivered
          </button>
        </div>

        <div className="orders-list">
          {orders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className={`order-card ${!order.isRead ? 'unread' : ''}`}
              >
                <div className="order-header">
                  <div>
                    <h3>
                      Order #{order._id.slice(-6)}
                      {!order.isRead && <span className="new-badge">NEW</span>}
                    </h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="order-status">
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusUpdate(order._id, e.target.value)}
                      style={{ backgroundColor: getStatusColor(order.status), color: 'white' }}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="preparation">Preparation</option>
                      <option value="delivered">Delivered</option>
                    </select>
                    {!order.isRead && (
                      <button
                        onClick={() => handleMarkAsRead(order._id)}
                        className="btn-mark-read"
                      >
                        Mark as Read
                      </button>
                    )}
                  </div>
                </div>

                <div className="order-details">
                  <div className="customer-info">
                    <h4>Customer</h4>
                    <p>{order.customer.name}</p>
                    <p>{order.customer.email}</p>
                    <p>{order.customer.phone}</p>
                  </div>

                  <div className="delivery-info">
                    <h4>Delivery Address</h4>
                    <p>{order.deliveryAddress.street}</p>
                    <p>
                      {order.deliveryAddress.city}, {order.deliveryAddress.state}{' '}
                      {order.deliveryAddress.zipCode}
                    </p>
                  </div>

                  <div className="order-items">
                    <h4>Items</h4>
                    {order.items.map((item, index) => (
                      <div key={index} className="order-item">
                        <span>
                          {item.name} x {item.quantity}
                        </span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="order-total">
                    <h4>Total: ${order.totalAmount.toFixed(2)}</h4>
                    {order.notes && (
                      <p className="order-notes">
                        <strong>Notes:</strong> {order.notes}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;

