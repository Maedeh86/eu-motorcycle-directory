import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { shopHelpers, reviewHelpers, serviceRequestHelpers } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import ServiceRequestForm from '../components/ServiceRequestForm';
import './ShopDetail.css';

export default function ShopDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const [shop, setShop] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showRequestForm, setShowRequestForm] = useState(false);

  useEffect(() => {
    loadShopDetails();
  }, [id]);

  const loadShopDetails = async () => {
    const { data: shopData } = await shopHelpers.getShopById(id);
    const { data: reviewData } = await reviewHelpers.getShopReviews(id);

    if (shopData) setShop(shopData);
    if (reviewData) setReviews(reviewData);

    setLoading(false);
  };

  if (loading) return <div className="loading-container">Loading...</div>;
  if (!shop) return <div className="error-container">Shop not found</div>;

  return (
    <div className="shop-detail-container">
      <div className="shop-detail-header">
        <div>
          <h1>{shop.name}</h1>
          <p className="shop-location">{shop.city}, {shop.country}</p>
        </div>
        {user && (
          <button
            onClick={() => setShowRequestForm(true)}
            className="btn-primary btn-request"
          >
            Request Service
          </button>
        )}
      </div>

      <div className="shop-detail-content">
        <div className="shop-info-section">
          <h2>Contact Information</h2>
          <div className="contact-info">
            <div><strong>Address:</strong> {shop.address}</div>
            <div><strong>Phone:</strong> {shop.phone}</div>
            <div><strong>Email:</strong> {shop.email}</div>
            {shop.website && (
              <div>
                <strong>Website:</strong>{' '}
                <a href={shop.website} target="_blank" rel="noopener noreferrer">
                  {shop.website}
                </a>
              </div>
            )}
          </div>

          {shop.description && (
            <>
              <h2>About</h2>
              <p>{shop.description}</p>
            </>
          )}

          <h2>Services Offered</h2>
          <div className="services-tags">
            {shop.services?.map(service => (
              <span key={service} className="tag">{service}</span>
            ))}
          </div>

          <h2>Brand Specializations</h2>
          <div className="services-tags">
            {shop.brands?.map(brand => (
              <span key={brand} className="tag">{brand}</span>
            ))}
          </div>
        </div>

        <div className="reviews-section">
          <h2>Reviews ({reviews.length})</h2>
          {reviews.length === 0 ? (
            <p>No reviews yet. Be the first to leave a review!</p>
          ) : (
            reviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <strong>{review.user?.full_name || 'Anonymous'}</strong>
                  <span className="rating">{'⭐'.repeat(review.rating)}</span>
                </div>
                {review.title && <h3>{review.title}</h3>}
                <p>{review.comment}</p>
                <small>{new Date(review.created_at).toLocaleDateString()}</small>
              </div>
            ))
          )}
        </div>
      </div>

      {showRequestForm && (
        <ServiceRequestForm
          shopId={id}
          shopName={shop.name}
          onClose={() => setShowRequestForm(false)}
        />
      )}
    </div>
  );
}
