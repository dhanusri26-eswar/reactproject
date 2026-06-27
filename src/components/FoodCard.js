import React from 'react';

function FoodCard({ item, addToCart }) {
  const price = item.defaultPrice ? item.defaultPrice / 100 : 150;

  return (
    <div className="food-card">
      <img src={`/images/${item.imgName || 'food.jpeg'}`} alt={item.name} className="food-img" onError={(e) => { e.target.src = '/images/food.jpeg' }} />
      <div className="food-info">
        <h3>{item.name}</h3>
        <p className="food-desc">{item.description}</p>
        <div className="food-bottom">
          <span className="price">₹{price}</span>
          <button className="add-btn" onClick={() => addToCart(item)}>Add</button>
        </div>
      </div>
    </div>
  );
}

export default FoodCard;
