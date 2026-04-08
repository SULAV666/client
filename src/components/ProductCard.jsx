/**
 * ProductCard — Individual product tile with image, hover overlay, and info.
 */

// The bridge to your Render backend for images
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ProductCard({ product, onClick, index }) {
  // UPDATED: Points to the cloud uploads folder on Render
  const imageUrl = product.image ? `${API_URL}/uploads/${product.image}` : null;

  return (
    <article
      className="product-card"
      onClick={() => onClick(product)}
      style={{ animationDelay: `${index * 0.08}s` }}
      // UPDATED: Support for MongoDB _id
      id={`product-card-${product.id || product._id}`}
    >
      {/* Out-of-stock badge */}
      {!product.in_stock && (
        <div className="product-card__badge product-card__badge--oos">Out of Stock</div>
      )}

      {/* Category badge (only if in stock) */}
      {product.in_stock && product.category && (
        <div className="product-card__badge">{product.category}</div>
      )}

      {/* Image */}
      <div className="product-card__image-wrap">
        {imageUrl ? (
          <img
            className="product-card__image"
            src={imageUrl}
            alt={product.name}
            loading="lazy"
          />
        ) : (
          <div className="product-card__placeholder">
            👗
            <span>{product.category}</span>
          </div>
        )}

        <div className="product-card__overlay">
          <span className="product-card__view-btn">View Details</span>
        </div>
      </div>

      {/* Info */}
      <div className="product-card__info">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <div className="product-card__price">
          रू {product.price?.toLocaleString('en-NP')}
        </div>
        {product.sizes?.length > 0 && (
          <div className="product-card__sizes">
            {product.sizes.map(s => (
              <span key={s} className="product-card__size-tag">{s}</span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}