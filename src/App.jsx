import React, { useState } from 'react';
import { Search, MapPin, Star, Clock, DollarSign, Heart, Calendar, Utensils } from 'lucide-react';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('Boston, MA');
  const [cuisine, setCuisine] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [mealPlan, setMealPlan] = useState([]);

  const searchRestaurants = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        term: searchQuery || 'restaurants',
        location: location,
        ...(cuisine && { categories: cuisine })
      });
      
      const response = await fetch(`/api/search?${params}`);
      const data = await response.json();
      setRestaurants(data.businesses || []);
    } catch (error) {
      console.error('Error searching restaurants:', error);
      alert('Failed to search restaurants. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (restaurant) => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === restaurant.id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== restaurant.id);
      } else {
        return [...prev, restaurant];
      }
    });
  };

  const addToMealPlan = (restaurant, mealType) => {
    const newMeal = {
      ...restaurant,
      mealType,
      date: new Date().toISOString().split('T')[0],
      id: `${restaurant.id}-${Date.now()}`
    };
    setMealPlan(prev => [...prev, newMeal]);
    alert(`Added to ${mealType} meal plan!`);
  };

  const isFavorite = (restaurantId) => {
    return favorites.some(fav => fav.id === restaurantId);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">
            <Utensils className="title-icon" />
            Boston Bite Planner
          </h1>
          <p className="subtitle">Discover & Plan Your Perfect Meals in Boston</p>
        </div>
      </header>

      <main className="main">
        <div className="search-section">
          <div className="search-container">
            <div className="search-input-group">
              <Search className="search-icon" />
              <input
                type="text"
                placeholder="Search for restaurants, cuisines..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && searchRestaurants()}
                className="search-input"
              />
            </div>

            <div className="search-input-group">
              <MapPin className="search-icon" />
              <input
                type="text"
                placeholder="Location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="search-input-group">
              <select
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="search-select"
              >
                <option value="">All Cuisines</option>
                <option value="italian">Italian</option>
                <option value="chinese">Chinese</option>
                <option value="mexican">Mexican</option>
                <option value="japanese">Japanese</option>
                <option value="thai">Thai</option>
                <option value="indian">Indian</option>
                <option value="american">American</option>
                <option value="seafood">Seafood</option>
              </select>
            </div>

            <button onClick={searchRestaurants} className="search-button" disabled={loading}>
              {loading ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>

        <div className="content-grid">
          <div className="restaurants-section">
            <h2 className="section-title">Restaurants</h2>
            {loading ? (
              <div className="loading">Loading amazing restaurants...</div>
            ) : restaurants.length > 0 ? (
              <div className="restaurant-grid">
                {restaurants.map((restaurant) => (
                  <div key={restaurant.id} className="restaurant-card">
                    {restaurant.image_url && (
                      <img 
                        src={restaurant.image_url} 
                        alt={restaurant.name}
                        className="restaurant-image"
                      />
                    )}
                    <div className="restaurant-content">
                      <div className="restaurant-header">
                        <h3 className="restaurant-name">{restaurant.name}</h3>
                        <button
                          onClick={() => toggleFavorite(restaurant)}
                          className={`favorite-button ${isFavorite(restaurant.id) ? 'active' : ''}`}
                        >
                          <Heart className="favorite-icon" />
                        </button>
                      </div>

                      <div className="restaurant-info">
                        <div className="info-item">
                          <Star className="info-icon" />
                          <span>{restaurant.rating} ({restaurant.review_count} reviews)</span>
                        </div>
                        {restaurant.price && (
                          <div className="info-item">
                            <DollarSign className="info-icon" />
                            <span>{restaurant.price}</span>
                          </div>
                        )}
                        <div className="info-item">
                          <MapPin className="info-icon" />
                          <span>{restaurant.location.city}</span>
                        </div>
                      </div>

                      {restaurant.categories && (
                        <div className="categories">
                          {restaurant.categories.slice(0, 3).map((cat, idx) => (
                            <span key={idx} className="category-tag">{cat.title}</span>
                          ))}
                        </div>
                      )}

                      <div className="meal-buttons">
                        <button onClick={() => addToMealPlan(restaurant, 'Breakfast')} className="meal-button">
                          Breakfast
                        </button>
                        <button onClick={() => addToMealPlan(restaurant, 'Lunch')} className="meal-button">
                          Lunch
                        </button>
                        <button onClick={() => addToMealPlan(restaurant, 'Dinner')} className="meal-button">
                          Dinner
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={48} />
                <p>Search for restaurants to get started!</p>
              </div>
            )}
          </div>

          <div className="sidebar">
            <div className="favorites-section">
              <h2 className="section-title">
                <Heart className="section-icon" />
                Favorites ({favorites.length})
              </h2>
              {favorites.length > 0 ? (
                <div className="favorites-list">
                  {favorites.map((fav) => (
                    <div key={fav.id} className="favorite-item">
                      <div>
                        <div className="favorite-name">{fav.name}</div>
                        <div className="favorite-rating">
                          <Star size={14} /> {fav.rating}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleFavorite(fav)}
                        className="remove-button"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-message">No favorites yet. Click the heart icon to add!</p>
              )}
            </div>

            <div className="meal-plan-section">
              <h2 className="section-title">
                <Calendar className="section-icon" />
                Meal Plan ({mealPlan.length})
              </h2>
              {mealPlan.length > 0 ? (
                <div className="meal-plan-list">
                  {mealPlan.map((meal) => (
                    <div key={meal.id} className="meal-item">
                      <div className="meal-type-badge">{meal.mealType}</div>
                      <div className="meal-name">{meal.name}</div>
                      <button
                        onClick={() => setMealPlan(prev => prev.filter(m => m.id !== meal.id))}
                        className="remove-button"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="empty-message">No meals planned yet. Add restaurants to your meal plan!</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
