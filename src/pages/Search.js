import React, { useState, useEffect } from 'react';
import menuData from '../menu.json';

function Search({ addToCart }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    if (!query) {
      setResults([]);
      return;
    }
    const allItems = menuData.flatMap(category => {
      if (category.card && category.card.card && category.card.card.itemCards) {
        return category.card.card.itemCards.map(item => item.card.info);
      }
      return [];
    });
    const filtered = allItems.filter(item => 
      item.name && item.name.toLowerCase().includes(query.toLowerCase())
    );
    setResults(filtered);
  }, [query]);

  return (
    <div className="search-page">
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search for restaurants and food" 
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input-large"
        />
        <span className="search-icon">🔍</span>
      </div>
      
      {query && (
        <div className="search-results">
          {results.length > 0 ? (
            results.map(item => {
              const price = item.defaultPrice ? item.defaultPrice / 100 : 150;
              return (
                <div key={item.id} className="search-item-card">
                  <img src={`/images/${item.imgName || 'food.jpeg'}`} alt={item.name} onError={(e) => { e.target.src = '/images/food.jpeg' }} />
                  <div className="search-item-info">
                    <h4>{item.name}</h4>
                    <p>₹{price}</p>
                    <p className="desc">{item.description}</p>
                  </div>
                  <button className="add-btn" onClick={() => addToCart(item)}>ADD</button>
                </div>
              );
            })
          ) : (
            <p>No results found for "{query}"</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Search;
