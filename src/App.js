import React, { useState } from 'react';
import Header from './components/Header';
import Home from './pages/Home';
import Cart from './pages/Cart';
import Search from './pages/Search';
import RestaurantMenu from './pages/RestaurantMenu';
import './styles/App.css';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  const addToCart = (item) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem => 
          cartItem.id === item.id 
            ? { ...cartItem, quantity: cartItem.quantity + 1 } 
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart((prevCart) => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, change) => {
    setCart((prevCart) => prevCart.map(item => {
      if (item.id === itemId) {
        const newQuantity = item.quantity + change;
        return { ...item, quantity: newQuantity > 0 ? newQuantity : 1 };
      }
      return item;
    }));
  };

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home setCurrentView={setCurrentView} setSelectedRestaurant={setSelectedRestaurant} />;
      case 'search':
        return <Search addToCart={addToCart} />;
      case 'cart':
        return <Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} />;
      case 'menu':
        return selectedRestaurant ? 
          <RestaurantMenu restaurant={selectedRestaurant} addToCart={addToCart} cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} /> 
          : <Home setCurrentView={setCurrentView} setSelectedRestaurant={setSelectedRestaurant} />;
      case 'help':
        return <div style={{padding: '50px', textAlign: 'center'}}><h2>Help & Support</h2><p>How can we help you today?</p></div>;
      default:
        return <Home setCurrentView={setCurrentView} setSelectedRestaurant={setSelectedRestaurant} />;
    }
  };

  return (
    <div className="App">
      <Header 
        cartCount={cart.length} 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      <main className="main-content">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
