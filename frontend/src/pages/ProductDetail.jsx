import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProduct, clearCurrentProduct } from '../store/slices/productSlice';
import { addToCart } from '../store/slices/cartSlice';
import { toast } from 'react-toastify';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentProduct, loading } = useSelector((state) => state.products);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    dispatch(fetchProduct(id));
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (currentProduct) {
      dispatch(addToCart({ product: currentProduct, quantity }));
      toast.success('Added to cart!');
    }
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  if (!currentProduct) {
    return <div className="container">Product not found</div>;
  }

  return (
    <div className="product-detail">
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Back
        </button>

        <div className="product-detail-content">
          <div className="product-images">
            <div className="main-image">
              <img
                src={
                  currentProduct.images[selectedImageIndex]?.url ||
                  'https://via.placeholder.com/500'
                }
                alt={currentProduct.name}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/500';
                }}
              />
            </div>
            {currentProduct.images.length > 1 && (
              <div className="thumbnail-images">
                {currentProduct.images.map((img, index) => (
                  <img
                    key={index}
                    src={img.url}
                    alt={`${currentProduct.name} ${index + 1}`}
                    className={selectedImageIndex === index ? 'active' : ''}
                    onClick={() => setSelectedImageIndex(index)}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150';
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="product-info-detail">
            <h1>{currentProduct.name}</h1>
            <p className="category">{currentProduct.category}</p>
            <p className="price">${currentProduct.price.toFixed(2)}</p>
            <p className="description">{currentProduct.description}</p>

            <div className="quantity-selector">
              <label>Quantity:</label>
              <div className="quantity-controls">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="btn-quantity"
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="btn-quantity"
                >
                  +
                </button>
              </div>
            </div>

            <button onClick={handleAddToCart} className="btn btn-primary btn-large">
              Add to Cart
            </button>

            <div className="stock-info">
              {currentProduct.inStock ? (
                <span className="in-stock">✓ In Stock</span>
              ) : (
                <span className="out-of-stock">Out of Stock</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;

