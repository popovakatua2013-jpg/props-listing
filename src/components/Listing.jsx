function formatTitle(title) {
  return title.length > 50 ? title.slice(0, 50) + '\u2026' : title;
}

function formatPrice(price, currency) {
  if (currency === 'USD') return '$' + price;
  if (currency === 'EUR') return '\u20AC' + price;
  if (currency === 'GBP') return '\u00A3' + price;
  return currency + ' ' + price;
}

function stockClass(quantity) {
  if (quantity <= 10) return 'stock-low';
  if (quantity <= 20) return 'stock-medium';
  return 'stock-high';
}

export default function Listing({ items = [] }) {
  return (
    <div className="container">
      <div className="product-grid">
        {items.slice(0, 12).map((item) => {
          const image = item.MainImage && item.MainImage.url_570xN;

          if (!item.title || !image) return null;

          return (
            <div className="product-card" key={item.listing_id}>
              <img src={image} alt={item.title} className="product-image" />
              <div className="product-info">
                <h3 className="product-title">{formatTitle(item.title)}</h3>
                <div className="price-container">
                  <div className="product-price">
                    {formatPrice(item.price, item.currency_code)}
                  </div>
                  <span className={`stock-badge ${stockClass(item.quantity)}`}>
                    {item.quantity} left
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
