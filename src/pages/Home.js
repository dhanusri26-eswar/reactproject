import React from 'react';
import restaurantData from '../Restaurant.json';

function Home({ setCurrentView, setSelectedRestaurant }) {
  const handleRestaurantClick = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setCurrentView('menu');
  };

  return (
    <div className="home">
      <div className="section">
        <h2>Top restaurant chains in Noida</h2>
        <div className="slider-container">
          {restaurantData.map(item => (
            <div key={item.info.id} className="slider-item" onClick={() => handleRestaurantClick(item.info)}>
              <img src={`/images/${item.info.cloudinaryImageId}.avif`} alt={item.info.name} onError={(e) => { e.target.src = '/images/food.jpeg' }} />
              <p>{item.info.name}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Restaurants with online food delivery in Noida</h2>
        <hr className="divider" />
        <div className="restaurant-grid">
          {restaurantData.map(item => (
            <div key={item.info.id} className="restaurant-card" onClick={() => handleRestaurantClick(item.info)}>
              <img src={`/images/${item.info.cloudinaryImageId}.avif`} alt={item.info.name} className="res-img" onError={(e) => { e.target.src = '/images/food.jpeg' }} />
              <div className="res-info">
                <h3>{item.info.name}</h3>
                <p className="res-cuisines">{item.info.cuisines?.join(', ')}</p>
                <p className="res-price">{item.info.costForTwo}</p>
                <div className="res-bottom">
                  <span className="res-rating">{item.info.avgRating} Rating</span>
                  <span className="res-time">3.2 mins</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
