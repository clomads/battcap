# LiPo Cell Capacity Calculator

A web-based tool for estimating the capacity of LiPo (Lithium Polymer) cells based on their physical dimensions.

Vibe coded with Cursor.

## Features

- **Dimension-based calculation**: Input length, width, and thickness to estimate capacity
- **Multiple chemistry support**: LiPo, Lithium-Ion, and LiFePO4
- **Size-dependent energy density**: Different values for small, medium, and large cells
- **Community feedback system**: Report actual capacities to improve accuracy
- **Real-time validation**: Input validation with visual feedback
- **Responsive design**: Works on desktop and mobile devices
- **Visual results**: Capacity range visualization and energy calculations
- **Data export**: Download community data for analysis

## How It Works

The calculator uses volume-based calculations and **size-dependent energy density values** to estimate cell capacity:

1. **Volume Calculation**: Length × Width × Thickness (in mm³)
2. **Size Classification**: 
   - Small: < 0.05L (like your 60×12×20mm example)
   - Medium: 0.05-0.5L (smartphone/tablet batteries)
   - Large: > 0.5L (EV/energy storage batteries)
3. **Energy Density**: Based on size category and chemistry type
4. **Capacity Estimation**: Conservative, typical, and optimistic estimates

## Chemistry Types

### LiPo (3.7V) - Pouch Cells
- **Small cells** (< 0.05L): 20-50 Wh/L
- **Medium cells** (0.05-0.5L): 100-200 Wh/L  
- **Large cells** (> 0.5L): 180-300 Wh/L

### Lithium-Ion (3.6V) - Pouch Cells
- **Small cells** (< 0.05L): 15-45 Wh/L
- **Medium cells** (0.05-0.5L): 90-180 Wh/L
- **Large cells** (> 0.5L): 160-270 Wh/L

### LiFePO4 (3.2V) - Pouch Cells
- **Small cells** (< 0.05L): 12-35 Wh/L
- **Medium cells** (0.05-0.5L): 70-140 Wh/L
- **Large cells** (> 0.5L): 130-210 Wh/L

## Usage

1. Open `index.html` in a web browser
2. Enter the cell dimensions in millimeters
3. Select the chemistry type
4. Click "Calculate Capacity"
5. View the estimated capacity range and energy values

## Example Calculations

### 18650 Cell (65mm × 18mm × 18mm)
- **Volume**: 21,060 mm³ (0.021 L)
- **Typical Capacity**: ~170 mAh
- **Energy**: ~0.63 Wh

### 21700 Cell (70mm × 21mm × 21mm)
- **Volume**: 30,870 mm³ (0.031 L)
- **Typical Capacity**: ~250 mAh
- **Energy**: ~0.93 Wh

### Small LiPo (60mm × 12mm × 20mm)
- **Volume**: 14,400 mm³ (0.0144 L)
- **Typical Capacity**: ~117 mAh
- **Energy**: ~0.43 Wh

## Technical Details

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **No external dependencies**: Pure vanilla JavaScript
- **Responsive design**: CSS Grid and Flexbox
- **Cross-browser compatible**: Works in all modern browsers
- **Data storage**: Uses localStorage for community feedback (no external servers)

## Community Feedback System

The calculator includes a feedback system that allows users to report actual cell capacities:

### How It Works
1. **Calculate capacity** for your cell dimensions
2. **Report actual capacity** by filling out the feedback form
3. **Choose submission method**:
   - **Save Locally**: Immediate improvements to your calculator
   - **Submit to Community**: Opens pre-filled GitHub issue for community review
4. **Improve accuracy** as the system learns from community data
5. **View statistics** showing average actual vs. sold capacities

### Data Privacy
- All data is stored locally in your browser
- No data is sent to external servers
- You can export or clear your data at any time
- Data persists between browser sessions

### Feedback Categories
- **Sold/Advertised Capacity**: What the manufacturer claims
- **Actual Tested Capacity**: What you measured
- **Size Category**: Automatically determined from dimensions
- **Chemistry Type**: LiPo, Li-ion, or LiFePO4

## Accuracy Notes

⚠️ **Important**: These are estimates only. Actual capacity may vary significantly based on:

- Cell quality and manufacturer
- Specific chemistry formulation
- Cell age and condition
- Temperature and usage conditions
- Manufacturing tolerances

The calculator provides a reasonable range but should not be used for critical applications without verification.

## File Structure

```
lipo-capacity-calculator/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript logic
└── README.md           # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues, feature requests, or pull requests to improve the calculator.

## Future Enhancements

- [ ] Add more chemistry types
- [ ] Include temperature effects
- [ ] Add cell age estimation
- [ ] Export results to CSV/PDF
- [ ] Mobile app version
- [ ] API endpoint for programmatic access
