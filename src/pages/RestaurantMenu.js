import React from 'react';
import menuData from '../menu.json';

function RestaurantMenu({ restaurant, addToCart, cart, updateQuantity, removeFromCart }) {
  const allItems = menuData.flatMap(category => {
    if (category.card && category.card.card && category.card.card.itemCards) {
      return category.card.card.itemCards.map(item => item.card.info);
    }
    return [];
  });

  return (
    <div className="restaurant-menu">
      <div className="menu-header">
        <h2>{restaurant.name}</h2>
        <p className="res-cuisines">{restaurant.cuisines?.join(', ')}</p>
        <p className="res-time">{restaurant.locality} - 3.2 mins</p>
        <div className="menu-rating">
          <span>★ {restaurant.avgRating}</span>
          <small>{restaurant.totalRatingsString}</small>
        </div>
      </div>
      
      <hr className="divider" />
      
      <div className="menu-list">
        <h3>Recommended</h3>
        {allItems.map(item => {
          const price = item.defaultPrice ? item.defaultPrice / 100 : 150;
          const cartItem = cart.find(c => c.id === item.id);
          
          return (
            <div key={item.id} className="menu-item-card">
              <div className="menu-item-info">
                <h4>{item.name}</h4>
                <p>₹{price}</p>
                <p className="desc">{item.description}</p>
              </div>
              <div className="menu-item-action">
                <img src={`/images/${item.imgName || 'food.jpeg'}`} alt={item.name} onError={(e) => { e.target.src = '/images/food.jpeg' }} />
                {cartItem ? (
                  <div className="qty-controls">
                    <button onClick={() => {
                      if (cartItem.quantity === 1) removeFromCart(item.id);
                      else updateQuantity(item.id, -1);
                    }}>-</button>
                    <span>{cartItem.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                ) : (
                  <button className="add-btn" onClick={() => addToCart(item)}>ADD</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default RestaurantMenu;
