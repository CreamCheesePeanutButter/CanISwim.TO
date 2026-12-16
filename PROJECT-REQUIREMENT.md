# PROJECT REQUIREMENTS — SwimSafe.TO

## Project Overview

**Project Name:** SwimSafe.TO  
**Main Concept:** Interactive Web Mapping with Leaflet and React Leaflet  
**Technology:** React, TypeScript, Leaflet, React Leaflet, GeoJSON, Axios, OpenStreetMap

SwimSafe.TO is a web application that allows users to explore swimming locations, including beaches and swimming pools. The application uses an interactive map to display swimming facilities and allows users to select locations to view additional information.

This project demonstrates the integration of an external mapping technology that extends the functionality of a standard React application.

---

## 1. Concept and Research (2 Points)

### 1.1 What is Leaflet?

Leaflet is an open-source JavaScript library used to create interactive maps for web applications.

It provides functionality such as:

- Displaying interactive maps.
- Adding markers and location pins.
- Supporting zooming and map navigation.
- Displaying popups and information when users select locations.
- Rendering geographic information using GeoJSON.

Leaflet is lightweight and focuses on providing the essential functionality required for interactive web mapping.

### 1.2 What is React Leaflet?

React Leaflet is a library that integrates Leaflet with React.

Leaflet itself uses JavaScript objects and methods to create maps. React Leaflet provides React components that allow developers to build maps using JSX and React's component-based architecture.

Some important React Leaflet components include:

| Component      | Purpose                                                      |
| -------------- | ------------------------------------------------------------ |
| `MapContainer` | Creates the map and initializes its position and zoom level. |
| `TileLayer`    | Displays the underlying map tiles.                           |
| `Marker`       | Displays a location marker.                                  |
| `Popup`        | Displays information when a marker is selected.              |
| `GeoJSON`      | Renders geographic data in GeoJSON format.                   |

### 1.3 What Problem Does It Solve?

Displaying geographic information using a traditional web interface can be difficult because users may need to search through lists or manually identify locations.

For SwimSafe.TO, users need a convenient way to find swimming facilities and understand where they are located.

Leaflet solves this problem by providing an interactive geographic interface.

Instead of displaying swimming facilities only as text, the application displays them directly on a map. Users can interact with the map, select markers, and view information about individual facilities.

### 1.4 How Does It Work?

The application uses the following process:

1. The React frontend requests swimming pool and beach information from the backend API.
2. Axios retrieves the location information from the API.
3. The application processes the geographic coordinates and converts the location data into GeoJSON features.
4. React Leaflet renders the geographic information using the `GeoJSON` component.
5. Leaflet displays the map, location markers, and interactive elements.
6. When a user selects a marker, the application updates the selected facility and displays its information.

### 1.5 Why Was Leaflet Chosen?

Leaflet was selected because it provides a lightweight and flexible mapping solution that works well with React.

The main reasons include:

- **Lightweight:** It provides essential mapping functionality without requiring a large mapping framework.
- **Open source:** It can be used without requiring a paid mapping subscription for its core functionality.
- **React integration:** React Leaflet makes it straightforward to integrate maps into React components.
- **GeoJSON support:** It supports geographic data that can be retrieved from the backend.
- **Customization:** Markers, popups, and map interactions can be customized to match the application's design.
- **Documentation:** It has documentation and examples that make implementation easier.

### 1.6 Alternatives Considered

Other mapping solutions include:

| Alternative          | Description                                                                        | Reason for Choosing Leaflet Instead                                                                                                        |
| -------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Google Maps Platform | Provides mapping, directions, places, and other geographic services.               | Leaflet provides the mapping functionality needed by this project without requiring the same platform-specific services and billing setup. |
| Mapbox GL JS         | Provides interactive maps with vector-based rendering and extensive customization. | Leaflet provides a simpler solution for the project's marker and GeoJSON requirements.                                                     |
| OpenLayers           | Provides advanced mapping and geographic data functionality.                       | Leaflet is more lightweight and straightforward for the project's requirements.                                                            |

Leaflet was selected because the project primarily requires displaying locations, rendering geographic data, and supporting basic map interactions rather than advanced GIS functionality.

### 1.7 Research Sources

The following sources were used to understand the technologies:

1. Leaflet Official Documentation:  
   https://leafletjs.com/reference.html

2. Leaflet Official Website:  
   https://leafletjs.com/

3. React Leaflet Documentation:  
   https://react-leaflet.js.org/docs/start-introduction/

4. React Leaflet MapContainer Documentation:  
   https://react-leaflet.js.org/docs/api-map/

5. OpenStreetMap:  
   https://www.openstreetmap.org/

---

## 2. Integration into the Project (4 Points)

### 2.1 Integration Overview

Leaflet and React Leaflet are integrated directly into the SwimSafe.TO application through the map component.

The map is not an isolated demonstration. It serves as a central feature of the application and allows users to interact with actual swimming location data retrieved from the backend.

### 2.2 Main Implementation

The mapping functionality is implemented using:

- **React Leaflet:** Integrates the map into the React frontend.
- **Leaflet:** Handles map rendering, markers, and user interactions.
- **OpenStreetMap:** Provides the underlying map tiles.
- **GeoJSON:** Represents geographic features and their coordinates.
- **Axios:** Retrieves swimming location data from the backend API.

### 2.3 Main Features

| Feature                    | Description                                                                            |
| -------------------------- | -------------------------------------------------------------------------------------- |
| Interactive map            | Users can zoom and move around the map.                                                |
| Swimming pool markers      | Displays swimming pool locations on the map.                                           |
| Beach markers              | Displays beach locations using a different marker style.                               |
| Custom markers             | Uses different colors and labels to distinguish facility types.                        |
| GeoJSON integration        | Converts geographic location information into features displayed on the map.           |
| Marker selection           | Allows users to select a swimming location.                                            |
| Facility information       | Displays additional information about the selected facility.                           |
| API integration            | Retrieves swimming location data from the backend.                                     |
| Loading and error handling | Displays appropriate states when location data is being retrieved or cannot be loaded. |
| Authentication             | Basic Authentication                                                                   |

### 2.4 Technologies and Their Responsibilities

| Technology    | Responsibility                                                   |
| ------------- | ---------------------------------------------------------------- |
| React         | Builds the frontend interface and manages application state.     |
| TypeScript    | Provides type safety for location data and component properties. |
| Leaflet       | Handles the underlying map functionality.                        |
| React Leaflet | Provides React components for displaying the map.                |
| Axios         | Communicates with the backend API.                               |
| GeoJSON       | Structures geographic data for map rendering.                    |

Backend
| Technology | Responsibility |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Express.js | Provides the backend web framework for creating API endpoints, handling HTTP requests, and managing server-side functionality. |
| Helmet | Improves backend security by setting HTTP security headers to help protect against common web vulnerabilities. |
| SQL | Stores, organizes, and retrieves application data from a relational database. |
| CORS | Controls cross-origin requests, allowing the frontend application to communicate securely with the backend API from an authorized origin. |

### 2.5 Project Structure

The main implementation is organized into components:

```text
src/
├── api/                       ---- API controller to attach headers and token for every api call (Axios packages)
│   └── axiosClient.ts
├── components/                ---- Basic components that is used in pages
│   ├── MapComponent.tsx
│   ├── MapHeader.tsx
│   └── ...
├── DTOs/                      ---- Data Transfer Object for type interface
│   ├── LocationDTO.ts
│   └── ...
├── Layout/                      ---- Layout for Pages
│   ├── MainLayout.tsx
│   └── ...
└── pages/                     ---- Main Page UI
│   ├── MapPage.tsx
    └── ...
```

### 2.6 Deployment Requirements

**Application URL:** [Access Link](https://caniswim-to-tv4x.onrender.com/)

### 2.7 Code Quality and Individual Contributions

Contributions are demonstrated through Git commits, pull requests, code changes, or documented research.

### 2.8 AI Usage Documentation

Documented in `AI-USAGE.md`.

## 3. Project Video (2 Points)

**Project Demonstration Video — Google Drive**

[Video link](https://drive.google.com/file/d/1Ptl1HbjD3JWtdczGpESknmbwGgDFAqos/view?usp=sharing)

Make sure the Google Drive sharing permissions allow the instructor to view the video.
