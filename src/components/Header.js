import React from 'react';

function Header({ cartCount, currentView, setCurrentView }) {
  return (
    <header className="header">
      <div className="logo" onClick={() => setCurrentView('home')}>
        <img src="/images/image.png" alt="FoodWeb" style={{ height: '50px' }} onError={(e) => { e.target.src = '/images/food.jpeg' }} />
      </div>
      
      <nav className="nav-links">
        <div className={`nav-item ${currentView === 'home' ? 'active' : ''}`} onClick={() => setCurrentView('home')}>
          <span>Home</span>
        </div>
        <div className={`nav-item ${currentView === 'help' ? 'active' : ''}`} onClick={() => setCurrentView('help')}>
          <span>Help</span>
        </div>
        <div className={`nav-item ${currentView === 'search' ? 'active' : ''}`} onClick={() => setCurrentView('search')}>
          <span>Search <span className="icon">🔍</span></span>
        </div>
        <div className={`nav-item ${currentView === 'cart' ? 'active' : ''}`} onClick={() => setCurrentView('cart')}>
          <span>Cart <span className="cart-badge">{cartCount}</span></span>
        </div>
      </nav>
    </header>
  );
}

export default Header;
