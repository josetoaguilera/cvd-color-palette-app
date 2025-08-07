import axios from 'axios';
import { CVDType, PaletteResponse, ValidationResult } from './types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

export const api = {
  async healthCheck(): Promise<{ status: string; message: string }> {
    const response = await axios.get(`${API_BASE_URL}/health`);
    return response.data;
  },

  async getCVDTypes(): Promise<CVDType[]> {
    const response = await axios.get(`${API_BASE_URL}/cvd-types`);
    return response.data.cvdTypes;
  },

  async generatePalette(
    baseColors: string[] = [],
    cvdType: string = 'protanopia',
    numColors: number = 5,
    paletteType: string = 'categorical'
  ): Promise<PaletteResponse> {
    const response = await axios.post(`${API_BASE_URL}/generate-palette`, {
      baseColors,
      cvdType,
      numColors,
      paletteType,
    });
    return response.data;
  },

  async validateColors(
    colors: string[],
    cvdType: string = 'protanopia'
  ): Promise<ValidationResult> {
    const response = await axios.post(`${API_BASE_URL}/validate-colors`, {
      colors,
      cvdType,
    });
    return response.data;
  },
};
