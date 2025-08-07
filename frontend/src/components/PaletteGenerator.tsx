import React, { useState } from 'react';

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
    <div className="bg-gray-50 p-6 rounded-xl mb-8 shadow-lg">
      <h2 className="mt-0 mb-6 text-gray-800 text-2xl font-semibold">Generate Color Palette</h2>
      
      <div className="mb-5">
        <label htmlFor="palette-type" className="block mb-2 font-semibold text-gray-800">
          Palette Type:
        </label>
        <select
          id="palette-type"
          value={paletteType}
          onChange={(e) => setPaletteType(e.target.value)}
          className="w-full max-w-xs p-2 border-2 border-gray-300 rounded-md text-base cursor-pointer bg-white transition-colors duration-300 hover:border-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          <option value="categorical">Categorical (Distinct Colors)</option>
          <option value="sequential">Sequential (Light to Dark)</option>
          <option value="diverging">Diverging (Two Extremes)</option>
          <option value="binary">Binary (Two Colors)</option>
        </select>
      </div>

      <div className="mb-5">
        <label htmlFor="num-colors" className="block mb-2 font-semibold text-gray-800">
          Number of Colors:
        </label>
        <input
          id="num-colors"
          type="number"
          min="2"
          max="20"
          value={numColors}
          onChange={(e) => setNumColors(parseInt(e.target.value))}
          className="w-full max-w-xs p-2 border-2 border-gray-300 rounded-md text-base transition-colors duration-300 hover:border-gray-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="mb-5">
        <label className="block mb-2 font-semibold text-gray-800">Base Colors (Optional):</label>
        <div className="flex gap-2.5 items-center mb-4">
          <input
            type="color"
            value={newColor}
            onChange={(e) => setNewColor(e.target.value)}
            className="w-15 h-10 border-2 border-gray-300 rounded-md cursor-pointer"
          />
          <button 
            onClick={addBaseColor} 
            className="px-4 py-2 bg-blue-500 text-white border-none rounded-md cursor-pointer text-sm transition-colors duration-300 hover:bg-blue-600"
          >
            Add Color
          </button>
        </div>
        
        {baseColors.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {baseColors.map((color, index) => (
              <div key={index} className="flex items-center gap-2 bg-white p-2 rounded-md border border-gray-300">
                <div
                  className="w-5 h-5 rounded border border-gray-400"
                  style={{ backgroundColor: color }}
                ></div>
                <span className="font-mono text-xs">{color}</span>
                <button
                  onClick={() => removeBaseColor(color)}
                  className="bg-red-500 text-white border-none rounded-full w-5 h-5 cursor-pointer text-sm flex items-center justify-center hover:bg-red-600 transition-colors duration-300"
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
        className={`bg-green-500 text-white border-none py-3 px-6 rounded-md text-base font-semibold cursor-pointer transition-colors duration-300 ${
          loading 
            ? 'opacity-60 cursor-not-allowed' 
            : 'hover:bg-green-600'
        } ${loading ? 'relative text-transparent' : ''}`}
      >
        {loading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        {loading ? 'Generating...' : 'Generate Palette'}
      </button>
    </div>
  );
};

export default PaletteGenerator;
