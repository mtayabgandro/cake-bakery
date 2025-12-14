import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 6 }));
  }, [dispatch]);

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to Cake Bakery</h1>
          <p>Delicious cakes made with love</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </section>

      <section className="featured-products">
        <div className="container">
          <h2>Featured Products</h2>
          {loading ? (
            <p>Loading...</p>
          ) : (
            <div className="products-grid">
              {products.slice(0, 6).map((product) => (
                <Link to={`/products/${product._id}`} key={product._id} className="product-card">
                  <img
                    src={product.images[0]?.url || '/placeholder.jpg'}
                    alt={product.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300';
                    }}
                  />
                  <h3>{product.name}</h3>
                  <p className="price">${product.price.toFixed(2)}</p>
                </Link>
              ))}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/products" className="btn btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

