# How to run the app

There are 2 folder for 2 side of the project:
- backend
- caniswim.to (frontend)

## Development mode
### For Backend

Run

1. `cd backend`
2. `npm install`
3. `npm run dev`

### For Frontend

Run

1. `cd caniswim.to`
2. `npm install`
3. `npm run dev`

## Production URL

You can also access the app through the link 

[Access Link](https://caniswim-to-tv4x.onrender.com/)

# Packages usage
### Backend

| Package          | Description                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `@libsql/client` | Connects the backend to the Turso database and executes SQL queries.                         |
| `cors`           | Allows the frontend to communicate with the backend across different origins.                |
| `dotenv`         | Loads environment variables from `.env` files, such as database credentials and JWT secrets. |
| `express`        | Provides the framework for building REST API endpoints and handling HTTP requests.           |
| `helmet`         | Improves API security by setting HTTP security headers.                                      |
| `jsonwebtoken`   | Generates and verifies JWT access and refresh tokens for user authentication.                |


### Frontend

| Package | Description |
|---|---|
| `axios` | Makes HTTP requests to the backend API to retrieve and send data. |
| `dotenv` | Loads environment variables from `.env` files for frontend configuration. |
| `leaflet` | Provides interactive maps for displaying swimming locations. |
| `react` | JavaScript library for building the application's user interface with reusable components. |
| `react-dom` | Renders React components into the browser's DOM. |
| `react-leaflet` | Integrates Leaflet maps and map components into React. |
| `react-router-dom` | Handles client-side navigation and routing between pages. |
| `tailwindcss` | Provides utility-first CSS classes for styling and responsive layouts. |
| `@tailwindcss/vite` | Integrates Tailwind CSS with the Vite development and build process. |

# Database and Hosting Service 
### Database
- Turso - SQLite

### Hosting Service
- Render
  +  Backend - Web host service
  +  Frontend - Backend - Web host service
