🎬 Movie Review Platform

A full-stack web application where users can browse movies, read reviews, rate films, and manage their watchlist.

🚀 Features Implemented

Home page with Featured & Trending Movies

Movie Listing page with all movies

Individual Movie Details page with info and reviews

Watchlist functionality (Add / Remove movies)

User Authentication (Signup / Login)

Profile page with user review history and watchlist

Review submission with star rating & text review

React Router for navigation

API integration with backend (Express + MongoDB)

⚙️ Tech Stack

Frontend: React, React Router, Context API
Backend: Node.js, Express.js
Database: MongoDB (Mongoose ODM)

📦 Setup & Installation
1️⃣ Clone the repo
git clone https://github.com/your-username/movie-review-platform.git
cd movie-review-platform

2️⃣ Install dependencies

Frontend:

cd frontend
npm install


Backend:

cd backend
npm install

3️⃣ Run the app

Start backend (in /backend):

npm start


Start frontend (in /frontend):

npm run dev

🗄️ Database Setup

Install MongoDB locally or use MongoDB Atlas.

Create a database named movieReviewDB.

Add sample movies in the movies collection (backend seeding script optional).

🔑 Environment Variables

Create a .env file in backend/ with:

PORT=5000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key

📖 API Documentation
Base URL
http://localhost:5000/api

Endpoints
Movies

GET /movies → Get all movies

GET /movies/:id → Get single movie details

Reviews

POST /movies/:id/reviews → Add a review

GET /movies/:id/reviews → Get reviews for a movie

Watchlist

GET /watchlist → Get user’s watchlist

POST /watchlist → Add to watchlist

DELETE /watchlist/:id → Remove from watchlist

Auth

POST /signup → Register user

POST /login → Authenticate user

📝 Notes & Design Decisions

Used React Context for global state management.

Kept UI responsive with grid layouts and inline styling.

Trending movies are determined by highest average ratings.

Featured movies are the first 5 in the database.

JWT used for authentication.

MongoDB chosen for flexibility in storing movie + review data.