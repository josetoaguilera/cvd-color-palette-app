import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { CVDType } from '../types';
import './CVDSelector.css';

interface CVDSelectorProps {
  selectedCVD: string;
  onCVDChange: (cvdType: string) => void;
}

const CVDSelector: React.FC<CVDSelectorProps> = ({ selectedCVD, onCVDChange }) => {
  const [cvdTypes, setCvdTypes] = useState<CVDType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCVDTypes = async () => {
      try {
        const types = await api.getCVDTypes();
        setCvdTypes(types);
      } catch (error) {
        console.error('Failed to fetch CVD types:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCVDTypes();
  }, []);

  if (loading) {
    return <div>Loading CVD types...</div>;
  }

  return (
    <div className="cvd-selector">
      <label htmlFor="cvd-select">Color Vision Deficiency Type:</label>
      <select
        id="cvd-select"
        value={selectedCVD}
        onChange={(e) => onCVDChange(e.target.value)}
        className="cvd-select"
      >
        {cvdTypes.map((type) => (
          <option key={type.value} value={type.value}>
            {type.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CVDSelector;
