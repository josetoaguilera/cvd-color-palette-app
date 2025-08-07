# CVD Color Palette Generator App

A full-stack web application for generating accessible color palettes optimized for Color Vision Deficiency (CVD). Built with React TypeScript frontend and Flask backend using the `cvd-color-palette-generator` library.

## Features

- Generate color palettes optimized for different types of color vision deficiency
- Support for multiple CVD types (Protanopia, Deuteranopia, Tritanopia, and their partial variants)
- Interactive color palette generation with base colors
- Color validation for accessibility
- Modern, responsive web interface
- Real-time palette preview and color copying

## Tech Stack

### Frontend
- React 18 with TypeScript
- Tailwind CSS for modern, responsive styling
- Axios for API communication

### Backend
- Flask with Python
- Flask-CORS for cross-origin requests
- cvd-color-palette-generator library

## Prerequisites

- Node.js (v16 or higher)
- Python 3.8 or higher
- pip (Python package manager)

## Installation & Setup

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd cvd-color-palette-app
```

### 2. Backend Setup

Navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment (recommended):
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

Install Python dependencies:
```bash
pip install -r requirements.txt
```

### 3. Frontend Setup

Navigate to the frontend directory:
```bash
cd ../frontend
```

Install Node.js dependencies:
```bash
npm install
```

## Running the Application

### 1. Start the Backend Server

In the backend directory:
```bash
python app.py
```

The Flask API will be available at `http://localhost:5001`

### 2. Start the Frontend Development Server

In the frontend directory:
```bash
npm start
```

The React app will be available at `http://localhost:3001` (or another port if 3000/3001 is occupied)

## API Endpoints

### Base URL: `http://localhost:5001/api`

- `GET /health` - Health check endpoint
- `GET /cvd-types` - Get available CVD types
- `POST /generate-palette` - Generate a color palette
- `POST /validate-colors` - Validate colors for CVD accessibility

### Generate Palette Request Body:
```json
{
  "baseColors": ["#3498db", "#e74c3c"],  // Optional base colors
  "cvdType": "protanopia",               // CVD type
  "numColors": 5                         // Number of colors to generate
}
```

### Validate Colors Request Body:
```json
{
  "colors": ["#3498db", "#e74c3c", "#2ecc71"],
  "cvdType": "protanopia"
}
```

## Usage

1. **Select CVD Type**: Choose the type of color vision deficiency to optimize for
2. **Set Parameters**: 
   - Specify the number of colors you want in your palette
   - Optionally add base colors that should be included
3. **Generate Palette**: Click "Generate Palette" to create an optimized color palette
4. **Copy Colors**: Click on any color to copy its hex value to clipboard
5. **Validate**: Use the validate button to check the accessibility of the generated colors

## CVD Types Supported

- **Protanopia** (Red-blind): Complete absence of red photoreceptors
- **Deuteranopia** (Green-blind): Complete absence of green photoreceptors  
- **Tritanopia** (Blue-blind): Complete absence of blue photoreceptors
- **Protanomaly** (Red-weak): Reduced sensitivity to red light
- **Deuteranomaly** (Green-weak): Reduced sensitivity to green light
- **Tritanomaly** (Blue-weak): Reduced sensitivity to blue light

## Development

### Project Structure
```
cvd-color-palette-app/
├── backend/
│   ├── app.py              # Flask application
│   └── requirements.txt    # Python dependencies
├── frontend/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── api.ts         # API service
│   │   ├── types.ts       # TypeScript types
│   │   └── App.tsx        # Main application
│   ├── package.json       # Node dependencies
│   └── tsconfig.json      # TypeScript config
└── README.md
```

### Building for Production

Frontend:
```bash
cd frontend
npm run build
```

The built files will be in the `frontend/build` directory.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built using the [cvd-color-palette-generator](https://pypi.org/project/cvd-color-palette-generator/) library
- Inspired by the need for accessible color design tools
