import React, { useState, useEffect } from 'react';
import { api } from '../api';
import { CVDType } from '../types';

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
    return <div className="text-gray-600">Loading CVD types...</div>;
  }

  return (
    <div className="mb-5">
      <label htmlFor="cvd-select" className="block mb-2 font-semibold text-gray-800">
        Color Vision Deficiency Type:
      </label>
      <select
        id="cvd-select"
        value={selectedCVD}
        onChange={(e) => onCVDChange(e.target.value)}
        className="w-full p-2.5 border-2 border-gray-300 rounded-md text-base bg-white cursor-pointer transition-colors duration-300 hover:border-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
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
