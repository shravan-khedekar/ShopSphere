
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">ShopSphere</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">Categories</a>
          <a href="#">Login</a>
          <a href="#">Cart 🛒</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div>
          <h1>Discover Your Next Favorite Thing</h1>
          <p>Explore quality products at amazing prices.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Shop by Category</h2>

        <div className="category-list">
          <div className="category">Electronics</div>
          <div className="category">Fashion</div>
          <div className="category">Accessories</div>
          <div className="category">Home & Living</div>
        </div>
      </section>

      {/* Products */}
      <section className="products">
        <h2>Featured Products</h2>

        <div className="product-list">
          <div className="product-card">
            <div className="product-image">🎧</div>
            <h3>Wireless Headphones</h3>
            <p>₹1,499</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">⌚</div>
            <h3>Smart Watch</h3>
            <p>₹2,499</p>
            <button>Add to Cart</button>
          </div>

          <div className="product-card">
            <div className="product-image">📱</div>
            <h3>Smartphone</h3>
            <p>₹14,999</p>
            <button>Add to Cart</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
