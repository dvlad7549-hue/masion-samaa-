
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Bed, Bath, Square, MapPin, Calendar, Tag, Phone, Mail, Shield, Clock, Users } from 'lucide-react';
import './UnitDetail.css';

interface UnitDetailProps {
  unitId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

const units = [
  {
    id: 'u1',
    title: 'Taj Sultan - Premium 3 Bedroom Villa',
    location: 'Taj City, Sultan Phase',
    price: 13000000,
    area: 198,
    bedrooms: 3,
    bathrooms: 3,
    type: 'Villa',
    image: 'https://images.unsplash.com/photo-1564078518343-471b95b48d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    status: 'Fully Finished',
    phase: 'Taj Sultan',
    floor: '3rd Floor',
    finishing: 'Fully finished + AC + KC',
    paymentPlan: 'Down payment 10%, installments for 7 years',
    roi: 8.5,
    deliveryDate: 'Delivered',
    developer: 'Taj City Development',
    description: 'Premium villa in the prestigious Taj Sultan compound with stunning views and modern amenities.',
    features: ['Swimming Pool', 'Gym', 'Security', 'Parking', 'Garden', 'Balcony'],
    paymentSchedule: [
      { milestone: 'Booking', percentage: 10, amount: 1300000 },
      { milestone: 'First Installment', percentage: 15, amount: 1950000 },
      { milestone: 'Second Installment', percentage: 15, amount: 1950000 },
      { milestone: 'Remaining', percentage: 60, amount: 7800000 }
    ]
  },
  {
    id: 'u2',
    title: 'Park Residence - 1 Bedroom Apartment',
    location: 'Taj City, Park Residence',
    price: 6500000,
    area: 85,
    bedrooms: 1,
    bathrooms: 1,
    type: 'Apartment',
    image: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    status: 'Fully Finished',
    phase: 'Park Residence',
    floor: 'RTM',
    finishing: 'Fully finished + AC + KC',
    paymentPlan: 'Down payment 15%, installments for 5 years',
    roi: 7.2,
    deliveryDate: '2024',
    developer: 'Taj City Development',
    description: 'Modern 1-bedroom apartment in the heart of Park Residence with excellent connectivity.',
    features: ['Community Pool', 'Gym', 'Security', 'Parking', 'Balcony'],
    paymentSchedule: [
      { milestone: 'Booking', percentage: 15, amount: 975000 },
      { milestone: 'Installments', percentage: 85, amount: 5525000 }
    ]
  }
];

const UnitDetail: React.FC<UnitDetailProps> = ({ unitId, isOpen, onClose }) => {
  const unit = units.find(u => u.id === unitId);

  if (!unit) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="unit-detail-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="unit-detail-container"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={onClose}>
              <X size={28} />
            </button>

            <div className="unit-detail-content">
              <div className="unit-detail-image">
                <img src={unit.image} alt={unit.title} />
                <div className="image-badges">
                  <span className={`status-badge ${unit.status.toLowerCase().replace(' ', '-')}`}>
                    {unit.status}
                  </span>
                  <div className="roi-badge">
                    <span>{unit.roi}% ROI</span>
                  </div>
                </div>
              </div>

              <div className="unit-detail-info">
                <h2 className="unit-title">{unit.title}</h2>

                <div className="unit-location">
                  <MapPin size={20} />
                  <span>{unit.location}</span>
                </div>

                <div className="unit-price">
                  EGP {unit.price.toLocaleString()}
                </div>

                <p className="unit-description">{unit.description}</p>

                <div className="unit-specs">
                  <div className="spec-item">
                    <