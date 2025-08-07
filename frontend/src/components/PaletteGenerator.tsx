import React, { useState } from 'react';
import './PaletteGenerator.css';

interface PaletteGeneratorProps {
  onGenerate: (baseColors: string[], numColors: number, paletteType: string) => void;
  loading: boolean;
}

const PaletteGenerator: React.FC<PaletteGeneratorProps> = ({ onGenerate, loading }) => {
  const [numColors, setNumColors] = useState(5);
  const [baseColors, setBaseColors] = useState<string[]>([]);
  const [newColor, setNewColor] = useState('#3498db');
  const [paletteType, setPaletteType] = useState('categorical');

  const addBaseColor = () => {
    if (newColor && !baseColors.includes(newColor)) {
      setBaseColors([...baseColors, newColor]);
    }
  };

  const removeBaseColor = (colorToRemove: string) => {
    setBaseColors(baseColors.filter(color => color !== colorToRemove));
  };

  const handleGenerate = () => {
    onGenerate(baseColors, numColors, paletteType);
  };

  return (
    <div className="palette-generator">
      <h2>Generate Color Palette</h2>
      
      <div className="generator-section">
        <label htmlFor="palette-type">Palette Type:</label>
        <select
          id="palette-type"
          value={paletteType}
          onChange={(e) => setPaletteType(e.target.value)}
          className="palette-type-select"
        >
          <option value="categorical">Categorical (Distinct Colors)</option>
          <option value="sequential">Sequential (Light to Dark)</option>
          <option value="diverging">Diverging (Two Extremes)</option>
          <option value="binary">Binary (Two Colors)</option>
        </select>
      </div>

      <div className="generator-section">
        <label htmlFor="num-colors">Number of Colors:</label>
        <input
          id="num-colors"
          type="number"
          min="2"
          max="20"
          value={numColors}
          onChange={(e) => setNumColors(parseInt(e.target.value))}
          className="number-input"
        />
      </div>

      <div className="generator-section">
        <label>Base Colors (Optional):</label>
        <div className="base-colors-input">
          <input
            type="color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            className="color-input"
          />
          <button onClick={addBaseColor} className="add-color-btn">
            Add Color
          </button>
        </div>
        
        {baseColors.length > 0 && (
          <div className="base-colors-list">
            {baseColors.map((color, index) => (
              <div key={index} className="base-color-item">
                <div
                  className="base-color-swatch"
                  style={{ backgroundColor: color }}
                ></div>
                <span className="base-color-value">{color}</span>
                <button
                  onClick={() => removeBaseColor(color)}
                  className="remove-color-btn"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`generate-btn ${loading ? 'loading' : ''}`}
      >
        {loading ? 'Generating...' : 'Generate Palette'}
      </button>
    </div>
  );
};

export default PaletteGenerator;
