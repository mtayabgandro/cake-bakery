import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { toast } from 'react-toastify';
import AddProductModal from '../../components/admin/AddProductModal';
import EditProductModal from '../../components/admin/EditProductModal';
import './AdminProducts.css';

const AdminProducts = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Security check: Verify admin role
  useEffect(() => {
    if (!isAuthenticated || !user || user.role !== 'admin') {
      toast.error('Access denied. Admin only.');
      navigate('/');
    }
  }, [isAuthenticated, user, navigate]);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchProducts();
    }
  }, [currentPage, user]);

  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/products?page=${currentPage}&limit=12`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(response.data.products);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      toast.error('Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Product deleted successfully');
      fetchProducts();
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('Access denied. Admin only.');
        navigate('/');
      } else if (error.response?.status === 401) {
        toast.error('Please login as admin');
        navigate('/admin/login');
      } else {
        toast.error(error.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  const handleAddSuccess = () => {
    setShowAddModal(false);
    fetchProducts();
  };

  const handleEditSuccess = () => {
    setEditingProduct(null);
    fetchProducts();
  };

  // Don't render if not admin
  if (!isAuthenticated || !user || user.role !== 'admin') {
    return null;
  }

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="admin-products">
      <div className="container">
        <div className="page-header">
          <div>
            <h1>Product Management</h1>
            <p className="admin-badge">Admin Only - Full CRUD Access</p>
          </div>
          <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
            + Add New Product
          </button>
        </div>

        <div className="products-grid">
          {products.map((product) => (
            <div key={product._id} className="product-admin-card">
              <img
                src={product.images[0]?.url || 'https://via.placeholder.com/300'}
                alt={product.name}
              />
              <div className="product-admin-info">
                <h3>{product.name}</h3>
                <p className="category">{product.category}</p>
                <p className="price">${product.price.toFixed(2)}</p>
                <p className="stock-status">
                  {product.inStock ? (
                    <span className="in-stock">✓ In Stock</span>
                  ) : (
                    <span className="out-of-stock">✗ Out of Stock</span>
                  )}
                </p>
                <div className="product-actions">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="btn btn-success"
                    title="Update product details"
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product._id)}
                    className="btn btn-danger"
                    title="Delete this product permanently"
                  >
                    🗑️ Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && <p>No products found. Add your first product!</p>}

        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(currentPage - 1)}
            className="btn"
          >
            Previous
          </button>
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <button
            disabled={currentPage >= totalPages}
            onClick={() => setCurrentPage(currentPage + 1)}
            className="btn"
          >
            Next
          </button>
        </div>
      </div>

      {showAddModal && (
        <AddProductModal
          onClose={() => setShowAddModal(false)}
          onSuccess={handleAddSuccess}
        />
      )}

      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSuccess={handleEditSuccess}
        />
      )}
    </div>
  );
};

export default AdminProducts;

