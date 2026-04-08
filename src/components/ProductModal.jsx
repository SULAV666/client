/**
 * ProductModal — Full product detail view with Buy → WhatsApp flow.
 */
import { useState } from 'react';
import WhatsAppPrompt from './WhatsAppPrompt';

// The bridge to your Render backend for images
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ProductModal({ product, onClose }) {
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  
  // Updated to use the dynamic API_URL from Render
  const imageUrl = product.image ? `${API_URL}/uploads/${product.image}` : null;

  // Close on backdrop click
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} id="product-modal">
      <div className="modal">
        <button className="modal__close" onClick={onClose} id="modal-close-btn">✕</button>

        <div className="modal__body">
          {/* Product Image */}
          <div className="modal__image-wrap">
            {imageUrl ? (
              <img className="modal__image" src={imageUrl} alt={product.name} />
            ) : (
              <div className="modal__image-placeholder">👗</div>
            )}
          </div>

          {/* Product Details / WhatsApp Prompt */}
          <div className="modal__details">
            {!showWhatsApp ? (
              <>
                <div className="modal__category">{product.category}</div>
                <h2 className="modal__name">{product.name}</h2>
                <div className="modal__price">
                  रू {product.price?.toLocaleString('en-NP')}
                </div>

                {!product.in_stock && (
                  <div className="modal__oos-badge">
                    ⚠ Currently Out of Stock
                  </div>
                )}

                <p className="modal__description">{product.description}</p>

                {/* Sizes */}
                {product.sizes?.length > 0 && (
                  <div className="modal__sizes-section">
                    <div className="modal__sizes-label">Available Sizes</div>
                    <div className="modal__sizes">
                      {product.sizes.map(s => (
                        <span key={s} className="modal__size-chip">{s}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Buy button */}
                <button
                  className="modal__buy-btn"
                  onClick={() => setShowWhatsApp(true)}
                  disabled={!product.in_stock}
                  id="buy-now-btn"
                >
                  {product.in_stock ? '🛒 Buy Now' : 'Out of Stock'}
                </button>
              </>
            ) : (
              <WhatsAppPrompt
                productName={product.name}
                onBack={() => setShowWhatsApp(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}