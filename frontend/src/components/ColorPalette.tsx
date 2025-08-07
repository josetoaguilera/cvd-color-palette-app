import React from 'react';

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
    <div className="my-5">
      {title && <h3 className="mb-4 text-gray-800 text-lg font-semibold">{title}</h3>}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-4 mb-5">
        {colors.map((color, index) => (
          <div
            key={index}
            className="relative h-24 rounded-lg cursor-pointer transition-all duration-200 shadow-md hover:-translate-y-0.5 hover:shadow-lg overflow-hidden group"
            style={{ backgroundColor: color }}
            onClick={() => {
              copyToClipboard(color);
              onColorClick?.(color);
            }}
            title={`Click to copy: ${color}`}
          >
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white p-2 text-xs font-mono text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-200">
              <span className="font-semibold">{color}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
