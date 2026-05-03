
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import UnitCard from './UnitCard';
import UnitDetail from './UnitDetail';
import './Units.css';

interface UnitsProps {
  addToWishlist: (id: string) => void;
  wishlistItems: string[];
}

const Units: React.FC<UnitsProps> = ({ addToWishlist, wishlistItems }) => {
  const [filterType, setFilterType] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
 