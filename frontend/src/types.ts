export interface CVDType {
  value: string;
  label: string;
}

export interface PaletteResponse {
  palette: string[];
  cvdType: string;
  numColors: number;
  paletteType?: string;
}

export interface ValidationResult {
  colors: string[];
  cvdType: string;
  validationResults: any;
}

export interface ColorPalette {
  colors: string[];
  name?: string;
}
