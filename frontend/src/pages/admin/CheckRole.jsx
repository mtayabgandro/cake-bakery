import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import './CheckRole.css';

const CheckRole = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="check-role-page">
      <div className="container">
        <div className="role-info-card">
          <h1>Your Account Information</h1>
          
          <div className="user-info">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p>
              <strong>Role:</strong>{' '}
              <span className={`role-badge ${user.role === 'admin' ? 'admin' : 'customer'}`}>
                {user.role === 'admin' ? '👑 Admin' : '👤 Customer'}
              </span>
            </p>
          </div>

          {user.role === 'customer' ? (
            <div className="access-info customer">
              <h2>Current Access Level: Customer</h2>
              <p>As a customer, you can:</p>
              <ul>
                <li>✓ View products</li>
                <li>✓ Add products to cart</li>
                <li>✓ Place orders</li>
              </ul>
              <p>You <strong>cannot</strong> add, edit, or delete products.</p>
              
              <div className="solution-box">
                <h3>Want to manage products?</h3>
                <p>You can upgrade your account to <strong>Admin</strong> role.</p>
                <div className="actions">
                  <button
                    onClick={() => navigate('/update-role')}
                    className="btn btn-primary"
                  >
                    Upgrade to Admin
                  </button>
                  <p className="note">This will give you full admin access to manage products</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="access-info admin">
              <h2>Current Access Level: Admin</h2>
              <p>As an admin, you have full access:</p>
              <ul>
                <li>✓ View products</li>
                <li>✓ Add new products</li>
                <li>✓ Edit existing products</li>
                <li>✓ Delete products</li>
                <li>✓ Manage orders</li>
                <li>✓ View dashboard</li>
              </ul>
              
              <div className="actions">
                <button
                  onClick={() => navigate('/admin/products')}
                  className="btn btn-primary"
                >
                  Go to Product Management
                </button>
                <button
                  onClick={() => navigate('/admin/dashboard')}
                  className="btn btn-secondary"
                >
                  Go to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckRole;

