/**
 * ProductGrid — Renders the grid of product cards with loading state.
 */
import ProductCard from './ProductCard';

export default function ProductGrid({ products, loading, onProductClick }) {
  // ── Loading State ──
  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <section className="product-section" id="products">
      <div className="container">
        <h2 className="product-section__title">Our Collection</h2>
        <p className="product-section__subtitle">
          Handpicked pieces celebrating South Asian artistry and Nepali heritage
        </p>

        <div className="product-grid">
          {products.length === 0 ? (
            <div className="product-grid__empty">
              <p>No products found in this category.</p>
            </div>
          ) : (
            products.map((product, i) => (
              <ProductCard
                // UPDATED: Support both standard 'id' and MongoDB '_id'
                key={product.id || product._id} 
                product={product}
                onClick={onProductClick}
                index={i}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}