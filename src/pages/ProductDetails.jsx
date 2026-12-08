
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Product not found');
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
  };

  if (loading) {
    return <p>Loading product details...</p>;
  }

  if (error || !product) {
    return <p>{error || 'Product not found'}</p>;
  }

  return (
    <section className="product-details-section">
      <div className="container">

        <div className="product-details-layout">

          <div className="product-details-image">
            <img
              src={product.image}
              alt={product.title}
            />
          </div>

          <div className="product-details-info">

            <p className="welcome-label">
              {product.category}
            </p>

            <h1>{product.title}</h1>

            <div className="details-rating">
              <Star
                size={18}
                fill="#D4AF37"
                color="#D4AF37"
              />

              <span>{product.rating?.rate}</span>

              <span>
                ({product.rating?.count} reviews)
              </span>
            </div>

            <h2 className="details-price">
              ${product.price.toFixed(2)}
            </h2>

            <p className="details-description">
              {product.description}
            </p>

            <button
              className="gold-button"
              onClick={handleAddToCart}
            >
              {added ? 'ADDED TO CART ✓' : 'ADD TO CART'}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ProductDetails;
