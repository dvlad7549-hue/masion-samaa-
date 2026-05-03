
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Bed, Bath, Square, MapPin, TrendingUp } from 'lucide-react';
import './UnitCard.css';

interface UnitCardProps {
  unit: {
    id: string;
    title: string;
    location: string;
    price: number;
    area: number;
    bedrooms: number;
    bathrooms: number;
    type: string;
    image: string;
    status: string;
    phase: string;
    floor: string;
    finishing: string;
    paymentPlan: string;
    roi: number;
  };
  isWishlisted: boolean;
  addToWishlist: (id: string) => void;
  onViewDetails: (id: string) => void;
}

const UnitCard: React.FC<UnitCardProps> = ({ unit, isWishlisted, addToWishlist, onViewDetails }) => {
  return (
    <motion.div 
      className="unit-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -10 }}
    >
      <div className="unit-image">
        <img src={unit.image} alt={unit.title} />
        <div className={`status-badge ${unit.status.toLowerCase().replace(' ', '-')}`}>
          {unit.status}
        </div>
        <motion.button
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => addToWishlist(unit.id)}
          whileTap={{ scale: 0.9 }}
        >
          <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
        </motion.button>
      </div>

      <div className="unit-content">
        <h3 className="unit-title">{unit.title}</h3>
        
        <div className="unit-location">
          <MapPin size={16} />
          <span>{unit.location}</span>
        </div>

        <div className="unit-details">
          <div className="detail-item">
            <Bed size={16} />
            <span>{unit.bedrooms} Beds</span>
          </div>
          <div className="detail-item">
            <Bath size={16} />
            <span>{unit.bathrooms} Baths</span>
          </div>
          <div className="detail-item">
            <Square size={16} />
            <span>{unit.area} m²</span>
          </div>
        </div>

        <div className="unit-footer">
          <div className="unit-price">
            EGP {unit.price.toLocaleString()}
          </div>
          <div className="unit-roi">
            <TrendingUp size={16} />
            <span>{unit.roi}% ROI</span>
          </div>
        </div>

        <div className="unit-actions">
          <button className="view-details-btn" onClick={() => onViewDetails(unit.id)}>
            View Details
          </button>
          <button className="quick-contact-btn">Quick Inquiry</button>
        </div>
      </div>
    </motion.div>
  );
};

export default UnitCard;
