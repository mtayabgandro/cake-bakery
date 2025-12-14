import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';
import './Products.css';

const categories = ['All', 'Birthday Cake', 'Wedding Cake', 'Cupcakes', 'Cookies', 'Pastries', 'Custom'];

const Products = () => {
  const dispatch = useDispatch();
  const { products, loading, totalPages, currentPage } = useSelector((state) => state.products);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(
      fetchProducts({
        category: selectedCategory === 'All' ? null : selectedCategory,
        page,
      })
    );
  }, [dispatch, selectedCategory, page]);

  return (
    <div className="products-page">
      <div className="container">
        <h1>Our Products</h1>

        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => {
                setSelectedCategory(category);
                setPage(1);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <p>Loading products...</p>
        ) : products.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <Link to={`/products/${product._id}`} key={product._id} className="product-card">
                  <img
                    src={product.images[0]?.url || '/placeholder.jpg'}
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300';
                    }}
                  />
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="category">{product.category}</p>
                    <p className="price">${product.price.toFixed(2)}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="btn"
              >
                Previous
              </button>
              <span>
                Page {page} of {totalPages}
              </span>
              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
                className="btn"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Products;

