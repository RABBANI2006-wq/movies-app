# CineSphere – 3D Movie Discovery Platform

<p align="center">

**An Interactive Movie Discovery and Rating Application**

</p>

## Overview

CineSphere is a full-stack movie discovery platform designed to provide an interactive way to explore, search, and rate movies. The application combines a modern React interface with 3D visualization and real-time communication to create an engaging movie browsing experience.

Users can explore movies through an animated 3D poster gallery, filter titles by genre, search for specific movies, view movie information, and submit ratings. Real-time updates allow users to see movie activity and the number of people currently connected to the platform.

## Key Features

- **3D Movie Gallery:** Interactive 3D movie posters displayed in a rotating visual environment.
- **Movie Discovery:** Browse movies with their titles, release years, and genres.
- **Search Functionality:** Find movies using their titles.
- **Genre Filtering:** Filter movies across different categories.
- **Movie Details:** View descriptions, directors, release years, and ratings.
- **Movie Rating System:** Submit ratings from 1 to 5 stars.
- **Real-Time Updates:** Receive live notifications when movies are added or rated.
- **Live Viewer Count:** Display the number of currently connected users.
- **Interactive UI:** Animated cards, hover effects, and responsive visual elements.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| 3D Visualization | Three.js, React Three Fiber, React Three Drei |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Real-Time Communication | WebSocket |
| Development Tools | Vite, npm |
| API Architecture | REST API |

## System Architecture

The application follows a client-server architecture.

**Frontend:** React.js manages the user interface, movie browsing, search, genre filtering, ratings, and 3D visualizations.

**Backend:** Node.js and Express.js handle API requests, movie data operations, and communication between the frontend and database.

**Database:** MongoDB stores movie information, descriptions, genres, and rating details.

**Real-Time Layer:** WebSocket enables live viewer counts, movie activity notifications, and rating updates across connected clients.

## Application Modules

1. **Movie Discovery Module:** Displays available movies through a 3D gallery and interactive movie cards.
2. **Search and Filter Module:** Helps users find movies by title and filter them by genre.
3. **Movie Information Module:** Presents detailed information about selected movies.
4. **Rating Module:** Allows users to submit ratings and maintains aggregate movie ratings.
5. **Real-Time Communication Module:** Broadcasts movie activities and viewer information to connected users.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/movies` | Retrieve movies with optional search and genre filters |
| GET | `/api/movies/:id` | Retrieve a specific movie |
| POST | `/api/movies` | Add a new movie |
| POST | `/api/movies/:id/rate` | Submit a movie rating |

**WebSocket Endpoint:** `/ws`

Real-time events include viewer count updates, movie viewing activity, newly added movies, and movie rating updates.

## Project Structure

```text
CineSphere/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Hero3D.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   └── package.json
│
├── server/
│   ├── models/
│   │   └── Movie.js
│   ├── index.js
│   ├── seed.js
│   ├── .env.example
│   └── package.json
│
├── package.json
└── README.md
```

## Installation and Setup

**Prerequisites**
- Node.js
- MongoDB
- npm

**1. Clone the repository**

```bash
git clone <your-repository-url>
cd movies-app
```

**2. Install dependencies**

```bash
npm run install:all
```

**3. Configure environment variables**

Create a `.env` file inside the server directory using `.env.example`.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/moviesapp
```

**4. Start the application**

```bash
npm run dev
```

**5. Access the application**

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- WebSocket: ws://localhost:5000/ws

## Learning Outcomes

Through this project, I explored full-stack application development, REST API integration, MongoDB database management, real-time communication using WebSockets, and interactive 3D rendering with React Three Fiber.

The project also helped me understand how frontend components, backend services, and database operations work together to deliver an interactive web application.

## Future Enhancements

- User authentication and personalized profiles.
- Movie watchlists and favorites.
- Advanced movie recommendations.
- Integration with external movie databases.
- Enhanced movie posters and trailers.

## Author

**Shaik Shane Rabbani**

---

*Developed as a full-stack web development project using the MERN technology stack.*
