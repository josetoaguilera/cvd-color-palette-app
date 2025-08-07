from flask import Flask, request, jsonify
from flask_cors import CORS
import json
import numpy as np
import sys
import os

# Add the package path to fix import issues
sys.path.append('/Users/josetoaguilera/Documents/projects/cvd-color-palette-app/backend/venv/lib/python3.9/site-packages/cvd_color_palette_generator')

try:
    from aux_functions import (
        rgb_cmap_to_lab_cmap,
        lab_cmap_to_rgb_cmap,
        rgb_to_lab,
        lab_to_rgb,
        show_colors
    )
    from categorical import categorical_selection_cvd, categorical_selection
    from sequential import sequential_selection_cvd, sequential_selection
    from diverging import diverging_selection_cvd, diverging_selection
    from binary import binary_selection
except ImportError as e:
    print(f"Import error: {e}")
    print("Falling back to basic functionality")

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({"status": "healthy", "message": "CVD Color Palette API is running"})

@app.route('/api/generate-palette', methods=['POST'])
def generate_palette():
    """Generate a color palette optimized for color vision deficiency"""
    try:
        data = request.get_json()
        
        # Extract parameters from request
        base_colors = data.get('baseColors', [])
        cvd_type = data.get('cvdType', 'protanopia')
        num_colors = data.get('numColors', 5)
        palette_type = data.get('paletteType', 'categorical')  # categorical, sequential, diverging, binary
        
        # Validate input
        if num_colors <= 0:
            return jsonify({"error": "Number of colors must be greater than 0"}), 400
        
        # For now, generate a simple palette using basic color theory
        # Since the library has import issues, we'll create a fallback implementation
        if base_colors:
            # Use base colors and generate variations
            palette = generate_palette_from_base_colors(base_colors, num_colors, cvd_type)
        else:
            # Generate a new palette
            palette = generate_default_palette(num_colors, palette_type, cvd_type)
        
        return jsonify({
            "palette": palette,
            "cvdType": cvd_type,
            "numColors": len(palette),
            "paletteType": palette_type
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

def generate_palette_from_base_colors(base_colors, num_colors, cvd_type):
    """Generate palette from base colors with CVD considerations"""
    import colorsys
    
    # Convert hex to RGB
    rgb_colors = []
    for hex_color in base_colors:
        hex_color = hex_color.lstrip('#')
        rgb = tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))
        rgb_colors.append([r/255.0 for r in rgb])
    
    palette = base_colors.copy()
    
    # Generate additional colors if needed
    while len(palette) < num_colors:
        # Use HSV color space for better color generation
        for base_rgb in rgb_colors:
            if len(palette) >= num_colors:
                break
            
            h, s, v = colorsys.rgb_to_hsv(*base_rgb)
            
            # Create variations
            for delta_h in [0.1, -0.1, 0.2, -0.2]:
                if len(palette) >= num_colors:
                    break
                
                new_h = (h + delta_h) % 1.0
                new_rgb = colorsys.hsv_to_rgb(new_h, s * 0.8, v * 0.9)
                hex_color = '#{:02x}{:02x}{:02x}'.format(
                    int(new_rgb[0] * 255),
                    int(new_rgb[1] * 255),
                    int(new_rgb[2] * 255)
                )
                if hex_color not in palette:
                    palette.append(hex_color)
    
    return palette[:num_colors]

def generate_default_palette(num_colors, palette_type, cvd_type):
    """Generate a default palette optimized for CVD"""
    import colorsys
    
    if palette_type == 'categorical':
        # Generate distinct colors with good separation
        palette = []
        for i in range(num_colors):
            hue = i / num_colors
            # Adjust saturation and value for CVD accessibility
            if cvd_type in ['protanopia', 'protanomaly']:
                # Avoid red spectrum, focus on blue-yellow
                hue = 0.15 + (hue * 0.7)  # Skip red range
            elif cvd_type in ['deuteranopia', 'deuteranomaly']:
                # Avoid green spectrum
                if hue < 0.5:
                    hue = hue * 0.3  # Compress to blue range
                else:
                    hue = 0.7 + (hue - 0.5) * 0.6  # Shift to orange-red range
            
            rgb = colorsys.hsv_to_rgb(hue, 0.8, 0.9)
            hex_color = '#{:02x}{:02x}{:02x}'.format(
                int(rgb[0] * 255),
                int(rgb[1] * 255),
                int(rgb[2] * 255)
            )
            palette.append(hex_color)
            
    elif palette_type == 'sequential':
        # Generate a sequential palette (light to dark)
        base_hue = 0.6  # Blue base
        if cvd_type in ['tritanopia', 'tritanomaly']:
            base_hue = 0.1  # Yellow-orange base for tritanopia
        
        palette = []
        for i in range(num_colors):
            value = 0.9 - (i * 0.7 / (num_colors - 1))  # From light to dark
            rgb = colorsys.hsv_to_rgb(base_hue, 0.7, value)
            hex_color = '#{:02x}{:02x}{:02x}'.format(
                int(rgb[0] * 255),
                int(rgb[1] * 255),
                int(rgb[2] * 255)
            )
            palette.append(hex_color)
            
    elif palette_type == 'diverging':
        # Generate a diverging palette (two colors + neutral middle)
        if cvd_type in ['protanopia', 'protanomaly']:
            color1_hue, color2_hue = 0.6, 0.15  # Blue to yellow
        elif cvd_type in ['deuteranopia', 'deuteranomaly']:
            color1_hue, color2_hue = 0.7, 0.05  # Purple to orange
        else:  # tritanopia
            color1_hue, color2_hue = 0.9, 0.4   # Pink to green
        
        palette = []
        mid_point = num_colors // 2
        
        for i in range(num_colors):
            if i <= mid_point:
                # First half
                ratio = i / mid_point if mid_point > 0 else 0
                hue = color1_hue
                saturation = 0.8 * (1 - ratio * 0.8)
                value = 0.9
            else:
                # Second half
                ratio = (i - mid_point) / (num_colors - mid_point - 1) if (num_colors - mid_point - 1) > 0 else 0
                hue = color2_hue
                saturation = 0.8 * ratio * 0.8 + 0.2
                value = 0.9
            
            rgb = colorsys.hsv_to_rgb(hue, saturation, value)
            hex_color = '#{:02x}{:02x}{:02x}'.format(
                int(rgb[0] * 255),
                int(rgb[1] * 255),
                int(rgb[2] * 255)
            )
            palette.append(hex_color)
            
    else:  # binary or fallback
        if cvd_type in ['protanopia', 'protanomaly']:
            palette = ['#0173b2', '#de8f05']  # Blue and orange
        elif cvd_type in ['deuteranopia', 'deuteranomaly']:
            palette = ['#d55e00', '#0173b2']  # Orange and blue
        else:  # tritanopia
            palette = ['#cc79a7', '#009e73']  # Pink and green
        
        # Extend if more colors needed
        while len(palette) < num_colors:
            palette.extend(palette)
        palette = palette[:num_colors]
    
    return palette

@app.route('/api/validate-colors', methods=['POST'])
def validate_colors():
    """Validate colors for CVD accessibility"""
    try:
        data = request.get_json()
        colors = data.get('colors', [])
        cvd_type = data.get('cvdType', 'protanopia')
        
        if not colors:
            return jsonify({"error": "No colors provided for validation"}), 400
        
        # Simple validation based on color difference
        validation_results = validate_cvd_palette(colors, cvd_type)
        
        return jsonify({
            "colors": colors,
            "cvdType": cvd_type,
            "validationResults": validation_results
        })
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

def validate_cvd_palette(colors, cvd_type):
    """Validate palette for CVD accessibility"""
    import colorsys
    
    results = {
        "overall_score": 0,
        "accessible": True,
        "issues": [],
        "recommendations": []
    }
    
    # Convert colors to HSV for analysis
    hsv_colors = []
    for color in colors:
        hex_color = color.lstrip('#')
        rgb = tuple(int(hex_color[i:i+2], 16) for i in (0, 2, 4))
        rgb_norm = [r/255.0 for r in rgb]
        hsv = colorsys.rgb_to_hsv(*rgb_norm)
        hsv_colors.append(hsv)
    
    # Check color distinctiveness
    min_hue_diff = float('inf')
    for i in range(len(hsv_colors)):
        for j in range(i + 1, len(hsv_colors)):
            hue_diff = abs(hsv_colors[i][0] - hsv_colors[j][0])
            hue_diff = min(hue_diff, 1.0 - hue_diff)  # Account for hue circle
            min_hue_diff = min(min_hue_diff, hue_diff)
    
    # CVD-specific validation
    if cvd_type in ['protanopia', 'protanomaly']:
        # Check for red-green confusion
        problematic_hues = []
        for i, (h, s, v) in enumerate(hsv_colors):
            if 0.0 <= h <= 0.15 or 0.25 <= h <= 0.4:  # Red and green ranges
                problematic_hues.append(i)
        
        if len(problematic_hues) > 1:
            results["issues"].append("Contains red-green colors that may be confusing for protanopia/protanomaly")
            results["accessible"] = False
            results["recommendations"].append("Consider using blue-yellow color ranges instead")
    
    elif cvd_type in ['deuteranopia', 'deuteranomaly']:
        # Similar to protanopia but with different sensitivity
        problematic_hues = []
        for i, (h, s, v) in enumerate(hsv_colors):
            if 0.0 <= h <= 0.2 or 0.3 <= h <= 0.45:
                problematic_hues.append(i)
        
        if len(problematic_hues) > 1:
            results["issues"].append("Contains colors that may be confusing for deuteranopia/deuteranomaly")
            results["accessible"] = False
            results["recommendations"].append("Consider using purple-orange color ranges")
    
    elif cvd_type in ['tritanopia', 'tritanomaly']:
        # Blue-yellow confusion
        problematic_hues = []
        for i, (h, s, v) in enumerate(hsv_colors):
            if 0.1 <= h <= 0.25 or 0.55 <= h <= 0.7:  # Yellow and blue ranges
                problematic_hues.append(i)
        
        if len(problematic_hues) > 1:
            results["issues"].append("Contains blue-yellow colors that may be confusing for tritanopia/tritanomaly")
            results["accessible"] = False
            results["recommendations"].append("Consider using red-green color ranges")
    
    # General accessibility checks
    if min_hue_diff < 0.1:
        results["issues"].append("Some colors are too similar in hue")
        results["accessible"] = False
        results["recommendations"].append("Increase hue differences between colors")
    
    # Calculate overall score
    if results["accessible"]:
        results["overall_score"] = 100
    else:
        # Deduct points for each issue
        results["overall_score"] = max(0, 100 - len(results["issues"]) * 20)
    
    return results

@app.route('/api/cvd-types', methods=['GET'])
def get_cvd_types():
    """Get available CVD types"""
    cvd_types = [
        {"value": "protanopia", "label": "Protanopia (Red-blind)"},
        {"value": "deuteranopia", "label": "Deuteranopia (Green-blind)"},
        {"value": "tritanopia", "label": "Tritanopia (Blue-blind)"},
        {"value": "protanomaly", "label": "Protanomaly (Red-weak)"},
        {"value": "deuteranomaly", "label": "Deuteranomaly (Green-weak)"},
        {"value": "tritanomaly", "label": "Tritanomaly (Blue-weak)"}
    ]
    
    return jsonify({"cvdTypes": cvd_types})

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5001)
