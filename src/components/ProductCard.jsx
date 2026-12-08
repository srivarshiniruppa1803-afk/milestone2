
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight } from 'lucide-react';

function ProductCard({ product }) {
  return (
    <article className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-image-container"
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        <span className="product-view-icon">
          <ArrowUpRight size={20} />
        </span>
      </Link>

      <div className="product-info">
        <h3 className="product-title">
          {product.title}
        </h3>

        <div className="product-rating">
          <Star size={15} fill="#D4AF37" color="#D4AF37" />

          <span>
            {product.rating?.rate || 'New'}
          </span>

          <span className="rating-count">
            ({product.rating?.count || 0} reviews)
          </span>
        </div>

        <div className="product-bottom">
          <p className="product-price">
            ${product.price?.toFixed(2)}
          </p>

          <Link
            to={`/product/${product.id}`}
            className="product-view-link"
          >
            View Details
          </Link>
        </div>
      </div>

    </article>
  );
}

export default ProductCard;
