# StormFlow

A modern, web-based TR-55 stormwater calculator for professional hydrologic analysis. Built for Professional Engineers conducting urban hydrology studies using the NRCS TR-55 methodology.

![StormFlow](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## Features

### Core Capabilities

- **Interactive Mapping**: Draw and edit drainage areas on an interactive Mapbox-powered map
- **NRCS Soil Classification**: Built-in hydrologic soil group selector (A, B, C, D)
- **Land Use Distribution**: Comprehensive land use/land cover interface with NRCS curve numbers
- **TR-55 Calculations**: Real-time calculation of:
  - Composite Curve Number (CN)
  - Time of Concentration (Tc)
  - Runoff depth and volume
  - Peak discharge
  - Complete runoff hydrograph
- **3D Visualization**: Interactive 3D terrain view of drainage areas
- **Live Hydrograph**: Real-time updating hydrograph chart with dimensionless unit hydrograph
- **Export Capabilities**:
  - PDF professional reports
  - CSV hydrograph data
  - JSON project files

### Technical Features

- Clean, modular component architecture
- TypeScript for type safety
- Zustand state management for reactive updates
- Mobile-responsive design
- Fast performance with optimized calculations

## Technology Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Mapping**: Mapbox GL JS with drawing tools
- **3D Graphics**: Three.js with React Three Fiber
- **Charts**: Recharts
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Geospatial**: Turf.js
- **Export**: jsPDF, PapaParse

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Mapbox account and API token

## Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/AMPEnviro/StormFlow.git
   cd StormFlow
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Mapbox token**:
   - Copy `.env.example` to `.env`
   - Get your Mapbox token from https://account.mapbox.com/access-tokens/
   - Add your token to `.env`:
     ```
     VITE_MAPBOX_TOKEN=your_token_here
     ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to `http://localhost:5173`

## Usage Guide

### Basic Workflow

1. **Set Project Information**
   - Click "Edit Project Info" in the header
   - Enter project name, location, and engineer name

2. **Draw Drainage Area**
   - Use the polygon tool on the map to draw your drainage area
   - The area is automatically calculated in acres

3. **Select Soil Type**
   - Choose the appropriate hydrologic soil group (A, B, C, or D)
   - Based on NRCS soil classification

4. **Add Land Uses**
   - Select land use types from the dropdown
   - Enter percentage of total area for each land use
   - Curve numbers are automatically assigned based on soil type
   - Total must equal 100%

5. **Select Storm Event**
   - Choose design storm (2-yr through 100-yr, 24-hour events)
   - Adjust rainfall depth if using local precipitation data

6. **View Results**
   - Results automatically update as inputs change
   - Review composite CN, runoff depth, time of concentration
   - Examine peak discharge and hydrograph

7. **Export Analysis**
   - Export complete report as PDF
   - Export hydrograph data as CSV
   - Save project file as JSON for later use

### Advanced Features

#### 3D Terrain Visualization
- Switch to "3D Terrain" view to see drainage area in 3D
- Use mouse to rotate, pan, and zoom
- Helpful for understanding watershed geometry

#### Real-time Calculations
- All calculations update automatically when inputs change
- Uses NRCS TR-55 methodology:
  - SCS Curve Number method for runoff
  - Kirpich equation for time of concentration
  - TR-55 graphical peak discharge method
  - Dimensionless unit hydrograph

## TR-55 Methodology

This calculator implements the NRCS TR-55 "Urban Hydrology for Small Watersheds" methodology:

### Runoff Calculation
```
Q = (P - 0.2S)² / (P + 0.8S)
where S = (1000/CN) - 10
```

### Time of Concentration
Uses Kirpich equation for overland flow time

### Peak Discharge
TR-55 graphical peak discharge method with Type II storm distribution

### Hydrograph
NRCS dimensionless unit hydrograph

## Project Structure

```
StormFlow/
├── src/
│   ├── components/         # React components
│   │   ├── MapView.tsx            # Interactive map
│   │   ├── TerrainViewer.tsx      # 3D visualization
│   │   ├── SoilSelector.tsx       # Soil type selector
│   │   ├── LandUseInput.tsx       # Land use interface
│   │   ├── StormEventSelector.tsx # Storm event picker
│   │   ├── ResultsPanel.tsx       # Results display
│   │   ├── HydrographChart.tsx    # Hydrograph chart
│   │   ├── ExportControls.tsx     # Export buttons
│   │   └── ProjectHeader.tsx      # Project info header
│   ├── data/               # Static data
│   │   ├── soilData.ts            # NRCS soil groups
│   │   ├── curveNumberData.ts     # CN lookup tables
│   │   └── stormEvents.ts         # Standard storm events
│   ├── utils/              # Utility functions
│   │   ├── tr55Calculator.ts      # TR-55 calculations
│   │   └── exportUtils.ts         # Export functions
│   ├── stores/             # State management
│   │   └── projectStore.ts        # Zustand store
│   ├── types/              # TypeScript types
│   │   └── index.ts               # Type definitions
│   ├── App.tsx             # Main app component
│   └── main.tsx            # Entry point
├── public/                 # Static assets
├── index.html              # HTML template
└── package.json            # Dependencies
```

## Building for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` directory.

## Deployment

### Deploy to Netlify
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Deploy to Vercel
```bash
vercel --prod
```

### Deploy to GitHub Pages
```bash
npm run build
# Deploy the dist/ folder to gh-pages branch
```

## Important Notes

### Professional Use
- This calculator is designed for professional engineering use
- Results should be reviewed by a licensed Professional Engineer
- Verify all inputs and calculations before using in final designs

### Rainfall Data
- Default rainfall values are approximate
- Use local precipitation data (NOAA Atlas 14) for accurate analysis
- Adjust storm event rainfall depths based on your location

### Limitations
- Intended for small to medium watersheds (< 2000 acres)
- Uses simplified flow length and slope estimations
- Assumes Type II storm distribution
- Does not account for ponding, detention, or routing

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

Requires WebGL support for 3D visualization.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues, questions, or suggestions:
- Create an issue on GitHub
- Contact: [Your contact information]

## Acknowledgments

- NRCS for TR-55 methodology
- Mapbox for mapping platform
- Three.js community for 3D graphics

---

**Disclaimer**: This software is provided as-is for professional engineering analysis. Users are responsible for verifying all calculations and results. Always consult with a licensed Professional Engineer for final designs.
