import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { favoriteHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import './Favorites.css';

export default function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    if (!user) return;

    const { data } = await favoriteHelpers.getUserFavorites(user.id);
    if (data) setFavorites(data);
    setLoading(false);
  };

  const handleRemove = async (shopId) => {
    await favoriteHelpers.removeFavorite(user.id, shopId);
    setFavorites(favorites.filter(f => f.shop_id !== shopId));
  };

  if (loading) return <div className="loading-container">Loading...</div>;

  return (
    <div className="favorites-container">
      <h1>My Favorite Shops</h1>

      {favorites.length === 0 ? (
        <div className="empty-state">
          <p>You haven't added any favorite shops yet.</p>
          <a href="/" className="btn-primary">Browse Shops</a>
        </div>
      ) : (
        <div className="favorites-grid">
          {favorites.map(favorite => (
            <div key={favorite.id} className="favorite-card">
              <Link to={`/shop/${favorite.shop_id}`} className="card-link">
                <h3>{favorite.shop?.name}</h3>
                <p>{favorite.shop?.city}, {favorite.shop?.country}</p>
                <div className="shop-tags">
                  {favorite.shop?.services?.slice(0, 3).map(service => (
                    <span key={service} className="tag">{service}</span>
                  ))}
                </div>
              </Link>
              <button
                onClick={() => handleRemove(favorite.shop_id)}
                className="btn-remove"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
