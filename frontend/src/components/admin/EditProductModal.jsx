import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import './Modal.css';

const EditProductModal = ({ product, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Custom',
    inStock: true,
  });
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fileInputKey, setFileInputKey] = useState(0); // Force re-render of file input

  const categories = ['Birthday Cake', 'Wedding Cake', 'Cupcakes', 'Cookies', 'Pastries', 'Custom'];

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price.toString(),
        category: product.category,
        inStock: product.inStock,
      });
      setImages(product.images || []);
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setUploading(true);
    try {
      const token = localStorage.getItem('token');
      const uploadFormData = new FormData();
      files.forEach((file) => {
        uploadFormData.append('images', file);
      });

      const response = await axios.post(
        `/api/upload/product/${product._id}`,
        uploadFormData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      // Update images state with the new images from the response
      if (response.data.product && response.data.product.images) {
        setImages(response.data.product.images);
        toast.success(`Successfully uploaded ${files.length} image(s)`);
      } else {
        // Fallback: add new images to existing ones
        setImages([...images, ...response.data.images]);
        toast.success(`Successfully uploaded ${files.length} image(s)`);
      }
      
      // Reset file input to allow uploading the same file again
      setFileInputKey(prev => prev + 1);
      e.target.value = ''; // Clear the input
    } catch (error) {
      console.error('Image upload error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to upload images';
      toast.error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const handleRemoveImage = async (index) => {
    if (!window.confirm('Are you sure you want to remove this image?')) {
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.delete(`/api/upload/product/${product._id}/image/${index}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Update images from response or filter locally
      if (response.data.product && response.data.product.images) {
        setImages(response.data.product.images);
      } else {
        setImages(images.filter((_, i) => i !== index));
      }
      
      toast.success('Image removed successfully');
    } catch (error) {
      console.error('Remove image error:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to remove image';
      toast.error(errorMessage);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem('token');
      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        images: images,
      };

      await axios.put(`/api/products/${product._id}`, productData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('Product updated successfully');
      onSuccess();
    } catch (error) {
      if (error.response?.status === 403) {
        toast.error('Access denied. Admin only.');
      } else if (error.response?.status === 401) {
        toast.error('Please login as admin');
      } else {
        toast.error(error.response?.data?.message || 'Failed to update product');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Edit Product</h2>
          <button onClick={onClose} className="close-btn">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Price *</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Category *</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>
              <input
                type="checkbox"
                name="inStock"
                checked={formData.inStock}
                onChange={handleChange}
              />
              In Stock
            </label>
          </div>

          <div className="form-group">
            <label>Add More Images</label>
            <input
              key={fileInputKey}
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageChange}
              disabled={uploading}
              id="edit-product-images"
            />
            {uploading && (
              <p style={{ color: '#007bff', marginTop: '0.5rem' }}>
                ⏳ Uploading images... Please wait
              </p>
            )}
            {!uploading && images.length > 0 && (
              <p style={{ color: '#28a745', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                ✓ {images.length} image(s) attached
              </p>
            )}
          </div>

          {images.length > 0 && (
            <div className="image-preview-grid">
              {images.map((img, index) => (
                <div key={index} className="image-preview">
                  <img src={img.url} alt={`Preview ${index + 1}`} />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="remove-image-btn"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;

