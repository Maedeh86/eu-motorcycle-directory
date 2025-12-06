import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { shopHelpers } from '../lib/supabase';
import './Home.css';

export default function Home() {
  const [shops, setShops] = useState([]);
  const [filteredShops, setFilteredShops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('');
  const [serviceFilter, setServiceFilter] = useState('');
  const [brandFilter, setBrandFilter] = useState('');

  useEffect(() => {
    loadShops();
  }, []);

  useEffect(() => {
    filterShops();
  }, [shops, searchTerm, countryFilter, serviceFilter, brandFilter]);

  const loadShops = async () => {
    const { data, error } = await shopHelpers.getAllShops();
    if (!error && data) {
      setShops(data);
      setFilteredShops(data);
    }
    setLoading(false);
  };

  const filterShops = () => {
    let filtered = [...shops];

    if (searchTerm) {
      filtered = filtered.filter(shop =>
        shop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        shop.city.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (countryFilter) {
      filtered = filtered.filter(shop => shop.country === countryFilter);
    }

    if (serviceFilter) {
      filtered = filtered.filter(shop => shop.services?.includes(serviceFilter));
    }

    if (brandFilter) {
      filtered = filtered.filter(shop => shop.brands?.includes(brandFilter));
    }

    setFilteredShops(filtered);
  };

  const countries = [...new Set(shops.map(s => s.country))].sort();
  const services = [...new Set(shops.flatMap(s => s.services || []))].sort();
  const brands = [...new Set(shops.flatMap(s => s.brands || []))].sort();

  const calculateAverageRating = (shop) => {
    if (!shop.reviews || shop.reviews.length === 0) return 0;
    const sum = shop.reviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / shop.reviews.length).toFixed(1);
  };

  if (loading) {
    return <div className="loading-container">Loading shops...</div>;
  }

  return (
    <div className="home-container">
      <div className="hero">
        <h1>Find Motorcycle Repair Services Across Europe</h1>
        <p>Connect with trusted repair shops, book appointments, and get your bike serviced</p>
      </div>

      <div className="search-section">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name, city, or service..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filters">
          <select value={countryFilter} onChange={(e) => setCountryFilter(e.target.value)}>
            <option value="">All Countries</option>
            {countries.map(country => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>

          <select value={serviceFilter} onChange={(e) => setServiceFilter(e.target.value)}>
            <option value="">All Services</option>
            {services.map(service => (
              <option key={service} value={service}>{service}</option>
            ))}
          </select>

          <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)}>
            <option value="">All Brands</option>
            {brands.map(brand => (
              <option key={brand} value={brand}>{brand}</option>
            ))}
          </select>
        </div>

        <div className="stats">
          Showing {filteredShops.length} shop{filteredShops.length !== 1 ? 's' : ''}
        </div>
      </div>

      <div className="shops-grid">
        {filteredShops.length === 0 ? (
          <div className="no-results">
            <h2>No shops found</h2>
            <p>Try adjusting your search or filters</p>
          </div>
        ) : (
          filteredShops.map(shop => (
            <Link to={`/shop/${shop.id}`} key={shop.id} className="shop-card">
              <div className="shop-header">
                <div>
                  <h3 className="shop-name">{shop.name}</h3>
                  <span className="shop-country">{shop.country}</span>
                </div>
              </div>

              <div className="shop-info">
                <div className="info-item">
                  <span className="info-icon">📍</span>
                  <span>{shop.city}, {shop.address}</span>
                </div>
                <div className="info-item">
                  <span className="info-icon">📞</span>
                  <span>{shop.phone}</span>
                </div>
                {shop.email && (
                  <div className="info-item">
                    <span className="info-icon">✉️</span>
                    <span>{shop.email}</span>
                  </div>
                )}
              </div>

              {shop.services && shop.services.length > 0 && (
                <div className="services-section">
                  <div className="section-title">Services</div>
                  <div className="services-list">
                    {shop.services.slice(0, 5).map(service => (
                      <span key={service} className="service-tag">{service}</span>
                    ))}
                    {shop.services.length > 5 && (
                      <span className="service-tag">+{shop.services.length - 5} more</span>
                    )}
                  </div>
                </div>
              )}

              <div className="shop-footer">
                <div className="rating">
                  ⭐ {calculateAverageRating(shop) || 'No reviews'}
                  {shop.reviews?.length > 0 && ` (${shop.reviews.length})`}
                </div>
                {shop.price_range && (
                  <div className="price-range">{shop.price_range}</div>
                )}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
