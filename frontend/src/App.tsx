import React, { useState, useEffect } from 'react';
import CVDSelector from './components/CVDSelector';
import PaletteGenerator from './components/PaletteGenerator';
import ColorPalette from './components/ColorPalette';
import { api } from './api';
import { PaletteResponse } from './types';

function App() {
  const [selectedCVD, setSelectedCVD] = useState('protanopia');
  const [generatedPalette, setGeneratedPalette] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiStatus, setApiStatus] = useState<string>('checking...');

  useEffect(() => {
    // Check API health on component mount
    const checkApiHealth = async () => {
      try {
        await api.healthCheck();
        setApiStatus('connected');
      } catch (error) {
        setApiStatus('disconnected');
        setError('Unable to connect to the API. Make sure the Flask backend is running.');
      }
    };

    checkApiHealth();
  }, []);

  const handleGeneratePalette = async (baseColors: string[], numColors: number, paletteType: string) => {
    setLoading(true);
    setError(null);
    
    try {
      const response: PaletteResponse = await api.generatePalette(
        baseColors,
        selectedCVD,
        numColors,
        paletteType
      );
      setGeneratedPalette(response.palette);
    } catch (error) {
      setError('Failed to generate palette. Please try again.');
      console.error('Error generating palette:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleValidateColors = async () => {
    if (generatedPalette.length === 0) return;
    
    try {
      const validation = await api.validateColors(generatedPalette, selectedCVD);
      console.log('Validation results:', validation);
      // You can add UI to display validation results
    } catch (error) {
      console.error('Error validating colors:', error);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-100">
      <header className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white py-10 px-5 text-center shadow-lg">
        <h1 className="m-0 mb-2 text-4xl font-bold">CVD Color Palette Generator</h1>
        <p className="m-0 mb-5 text-xl opacity-90">Generate accessible color palettes for color vision deficiency</p>
        <div className={`inline-block py-1.5 px-3 rounded-full text-sm font-medium uppercase tracking-wide border ${
          apiStatus === 'connected' 
            ? 'bg-green-200 bg-opacity-20 text-green-300 border-green-300 border-opacity-30' 
            : apiStatus === 'disconnected'
            ? 'bg-red-200 bg-opacity-20 text-red-300 border-red-300 border-opacity-30'
            : 'bg-yellow-200 bg-opacity-20 text-yellow-300 border-yellow-300 border-opacity-30'
        }`}>
          API Status: {apiStatus}
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto p-10 w-full box-border">
        <div className="bg-white p-8 rounded-xl shadow-lg mb-8">
          <CVDSelector
            selectedCVD={selectedCVD}
            onCVDChange={setSelectedCVD}
          />
          
          <PaletteGenerator
            onGenerate={handleGeneratePalette}
            loading={loading}
          />
        </div>

        {error && (
          <div className="bg-red-50 text-red-800 p-4 rounded-lg border border-red-200 mb-5 text-center">
            {error}
          </div>
        )}

        {generatedPalette.length > 0 && (
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <ColorPalette
              colors={generatedPalette}
              title={`Generated Palette for ${selectedCVD}`}
            />
            
            <div className="flex gap-4 justify-center mt-5">
              <button
                onClick={handleValidateColors}
                className="py-2.5 px-5 border-none rounded-md text-sm font-semibold cursor-pointer transition-colors duration-300 bg-cyan-500 text-white hover:bg-cyan-600"
              >
                Validate Colors
              </button>
              <button
                onClick={() => {
                  const paletteText = generatedPalette.join(', ');
                  navigator.clipboard.writeText(paletteText);
                }}
                className="py-2.5 px-5 border-none rounded-md text-sm font-semibold cursor-pointer transition-colors duration-300 bg-gray-500 text-white hover:bg-gray-600"
              >
                Copy All Colors
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-gray-800 text-white text-center py-5 mt-auto">
        <p className="m-0 opacity-80">Built with React, TypeScript, and Flask using cvd-color-palette-generator</p>
      </footer>
    </div>
  );
}

export default App;
