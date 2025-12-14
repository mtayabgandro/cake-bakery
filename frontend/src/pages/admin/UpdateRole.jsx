import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { getCurrentUser } from '../../store/slices/authSlice';
import './UpdateRole.css';

const UpdateRole = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleUpdateToAdmin = async () => {
    if (!window.confirm('Are you sure you want to update your role to Admin? You will be able to manage products.')) {
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      // First, check if there's an admin who can update this
      // For now, we'll create an endpoint that allows self-upgrade if no admin exists
      // Or we can allow direct update via a special route
      
      const response = await axios.put(
        `/api/users/${user.id}/role`,
        { role: 'admin' },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      toast.success('Role updated to Admin successfully!');
      
      // Refresh user data
      await dispatch(getCurrentUser());
      
      // Redirect to admin dashboard
      setTimeout(() => {
        navigate('/admin/dashboard');
      }, 1500);
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('You need admin privileges to change roles. Please contact an existing admin.');
      } else {
        toast.error(error.response?.data?.message || 'Failed to update role');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="update-role-page">
      <div className="container">
        <div className="update-role-card">
          <h1>Update Your Role</h1>
          
          <div className="current-role">
            <p><strong>Current Role:</strong> <span className={`role-badge ${user.role}`}>{user.role}</span></p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          {user.role === 'customer' && (
            <div className="update-section">
              <h2>Upgrade to Admin</h2>
              <p>Click the button below to upgrade your account to Admin role. This will give you access to:</p>
              <ul>
                <li>Add, edit, and delete products</li>
                <li>Manage orders</li>
                <li>Access admin dashboard</li>
              </ul>
              <button
                onClick={handleUpdateToAdmin}
                disabled={loading}
                className="btn btn-primary btn-large"
              >
                {loading ? 'Updating...' : 'Upgrade to Admin'}
              </button>
            </div>
          )}

          {user.role === 'admin' && (
            <div className="info-section">
              <p>You are already an Admin! You have full access to manage products and orders.</p>
              <button
                onClick={() => navigate('/admin/products')}
                className="btn btn-primary"
              >
                Go to Product Management
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpdateRole;

