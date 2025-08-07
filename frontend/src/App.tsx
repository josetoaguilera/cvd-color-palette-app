import React, { useState, useEffect } from 'react';
import CVDSelector from './components/CVDSelector';
import PaletteGenerator from './components/PaletteGenerator';
import ColorPalette from './components/ColorPalette';
import { api } from './api';
import { PaletteResponse } from './types';
import './App.css';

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
    <div className="App">
      <header className="app-header">
        <h1>CVD Color Palette Generator</h1>
        <p>Generate accessible color palettes for color vision deficiency</p>
        <div className={`api-status ${apiStatus}`}>
          API Status: {apiStatus}
        </div>
      </header>

      <main className="app-main">
        <div className="controls-section">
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
          <div className="error-message">
            {error}
          </div>
        )}

        {generatedPalette.length > 0 && (
          <div className="results-section">
            <ColorPalette
              colors={generatedPalette}
              title={`Generated Palette for ${selectedCVD}`}
            />
            
            <div className="palette-actions">
              <button
                onClick={handleValidateColors}
                className="validate-btn"
              >
                Validate Colors
              </button>
              <button
                onClick={() => {
                  const paletteText = generatedPalette.join(', ');
                  navigator.clipboard.writeText(paletteText);
                }}
                className="copy-all-btn"
              >
                Copy All Colors
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React, TypeScript, and Flask using cvd-color-palette-generator</p>
      </footer>
    </div>
  );
}

export default App;
