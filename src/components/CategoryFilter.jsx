/**
 * CategoryFilter — Horizontal pill-style category buttons.
 */

// These MUST match the categories you use when adding products in the Admin Panel
const CATEGORIES = ['All', 'Sarees', 'Kurta Sets', 'Lehenga Choli', 'Nepali Cultural Wear'];

export default function CategoryFilter({ active, onChange }) {
  return (
    <section className="category-filter" id="category-filter-section">
      <div className="container">
        <div className="category-filter__inner">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              // Dynamically adds the 'active' class to highlight the chosen category
              className={`category-filter__btn${active === cat ? ' active' : ''}`}
              onClick={() => onChange(cat)}
              // Generates a clean ID for CSS/Testing (e.g., filter-lehenga-choli)
              id={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}