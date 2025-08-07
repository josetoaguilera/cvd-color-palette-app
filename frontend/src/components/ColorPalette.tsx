import React from 'react';
import './ColorPalette.css';

interface ColorPaletteProps {
  colors: string[];
  title?: string;
  onColorClick?: (color: string) => void;
}

const ColorPalette: React.FC<ColorPaletteProps> = ({ colors, title, onColorClick }) => {
  const copyToClipboard = (color: string) => {
    navigator.clipboard.writeText(color);
    // You could add a toast notification here
  };

  return (
    <div className="color-palette">
      {title && <h3 className="palette-title">{title}</h3>}
      <div className="color-grid">
        {colors.map((color, index) => (
          <div
            key={index}
            className="color-swatch"
            style={{ backgroundColor: color }}
            onClick={() => {
              copyToClipboard(color);
              onColorClick?.(color);
            }}
            title={`Click to copy: ${color}`}
          >
            <div className="color-info">
              <span className="color-value">{color}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
