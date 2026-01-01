# แผนที่จุดเลือกตั้ง กทม. (Bangkok Election Map)

Interactive map showing election locations in Bangkok.

## Prerequisites

- Node.js 18+ installed

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser.

## Build for Production

```bash
# Generate data (runs automatically via prebuild)
npm run generate-data

# Build
npm run build

# Start production server
npm start
```

## Static HTML Version

Open `template.html` directly in a browser for a standalone version without Node.js.

## Tech Stack

- **Next.js 15** - React framework
- **React 19** - UI library
- **Leaflet** - Interactive maps
- **React Leaflet** - React components for Leaflet
