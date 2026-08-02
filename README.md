# Live Poll

Live Poll is a real-time polling app built with React, Express, Socket.IO, and MongoDB. Users can create polls, share them with others, and see vote updates instantly as responses come in.

## Features

- Create and manage polls
- Real-time vote updates through Socket.IO
- Live poll results for connected users
- Simple React-based UI for creating and viewing polls
- MongoDB-backed persistence for poll data

## Tech Stack

- Frontend: React, React Router, Socket.IO client
- Backend: Node.js, Express, Socket.IO
- Database: MongoDB + Mongoose

## Prerequisites

- Node.js and npm
- MongoDB server running locally or a MongoDB connection string

## Installation

From the project root, install dependencies for both client and server:

```bash
npm run install-all
```

## Environment Variables

Create a `.env` file inside the `server` folder with your MongoDB connection string:

```env
MONGO_URI=mongodb://localhost:27017/livepoll
PORT=5000
```

## Running the App

### Development mode

Run both frontend and backend together:

```bash
npm start
```

This will start:
- Client on http://localhost:3000
- Server on http://localhost:5000

### Run client only

```bash
npm run client
```

### Run server only

```bash
npm run server
```

### Production build

```bash
npm run build
npm run start:prod
```

## Project Structure

```text
client/        # React frontend
server/        # Express + Socket.IO backend
```

## Notes

- The client expects the backend API at `http://localhost:5000`.
- Real-time updates rely on Socket.IO room-based polling.

## License

ISC
