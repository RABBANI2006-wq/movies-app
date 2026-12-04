# CineSphere – MERN Movies App (REST API + WebSocket + 3D UI)

## Run
1. Start MongoDB locally (or set MONGO_URI in server/.env – copy server/.env.example).
2. `npm run install:all`
3. `npm run dev`
   - API + WebSocket: http://localhost:5000  (ws path: /ws)
   - Client: http://localhost:5173

## API
- GET  /api/movies?q=&genre=
- GET  /api/movies/:id
- POST /api/movies          { title, year, genre, director, description, color }
- POST /api/movies/:id/rate { score: 1-5 }

## WebSocket events (server -> client)
viewers, watching, movie:new, movie:rated
