/**
 * StoreFront — Main customer-facing page.
 * Hero → Category Filter → Product Grid → Product Modal → Footer
 */
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import HeroBanner from '../components/HeroBanner';
import CategoryFilter from '../components/CategoryFilter';
import ProductGrid from '../components/ProductGrid';
import ProductModal from '../components/ProductModal';
import Footer from '../components/Footer';

// Use 'getProducts' and rename it to 'fetchProducts' to match the existing code
import { getProducts as fetchProducts } from '../services/api';

export default function StoreFront() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Fetch products whenever category changes
  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        // This now calls your live Render URL via the updated api.js
        const data = await fetchProducts(activeCategory);
        setProducts(data);
      } catch (err) {
        console.error('Failed to load products from Render:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [activeCategory]);

  // Scroll to products section
  const scrollToProducts = () => {
    // Added an ID to the products div in the return to make this scroll work
    document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = selectedProduct ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedProduct]);

  return (
    <>
      <Navbar />
      <HeroBanner onShopClick={scrollToProducts} />
      
      {/* Added ID here for the scroll function */}
      <div id="products-section">
        <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        <ProductGrid
          products={products}
          loading={loading}
          onProductClick={setSelectedProduct}
        />
      </div>

      <Footer />

      {/* Product Detail Modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}