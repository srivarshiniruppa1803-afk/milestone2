
import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(
          'https://fakestoreapi.com/products'
        );

        if (!response.ok) {
          throw new Error('Unable to fetch products');
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = [
    'all',
    ...new Set(products.map((product) => product.category))
  ];

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === 'low-high') {
        return a.price - b.price;
      }

      if (sortOrder === 'high-low') {
        return b.price - a.price;
      }

      if (sortOrder === 'name') {
        return a.title.localeCompare(b.title);
      }

      return 0;
    });

  if (loading) {
    return <p>Loading LUXORA collection...</p>;
  }

  if (error) {
    return <p>Something went wrong: {error}</p>;
  }

  return (
    <section className="products-section" id="products">
      <div className="container">

        <div className="products-heading">
          <p className="welcome-label">OUR COLLECTION</p>

          <h2 className="section-title">
            Explore Our <span className="gold-text">Products</span>
          </h2>

          <p className="products-description">
            Discover our carefully selected collection.
          </p>
        </div>

        <div className="product-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search for products..."
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />
        </div>

        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? 'category-btn active'
                  : 'category-btn'
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category === 'all' ? 'All Products' : category}
            </button>
          ))}
        </div>

        <div className="sorting-container">
          <label htmlFor="product-sort">Sort By:</label>

          <select
            id="product-sort"
            value={sortOrder}
            onChange={(event) => setSortOrder(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </div>

        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <p className="no-products">
              No products found. Try another search or category.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}

export default Home;
