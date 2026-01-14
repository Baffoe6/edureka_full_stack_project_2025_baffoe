import React from 'react';
import './ImageGallery.css';

const ImageGallery = ({ images, restaurantName, onClose }) => {
  const defaultImages = [
    '/images/restaurant-interior-1.jpg',
    '/images/food-dish-1.jpg',
    '/images/food-dish-2.jpg',
    '/images/restaurant-ambience.jpg'
  ];

  const displayImages = images && images.length > 0 ? images : defaultImages;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal gallery-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">{restaurantName} - Gallery</h2>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          <div className="gallery-grid">
            {displayImages.map((image, index) => (
              <div key={index} className="gallery-item">
                <img
                  src={image}
                  alt={`${restaurantName} ${index + 1}`}
                  onError={(e) => { e.target.src = '/images/default-restaurant.jpg'; }}
                />
              </div>
            ))}
          </div>

          {displayImages.length === 0 && (
            <div className="no-images">
              <p>No images available for this restaurant</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
