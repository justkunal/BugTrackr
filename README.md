# BugTrackr

BugTrackr is a simple bug tracking application that allows you to manage and track bugs in your projects. It provides a clean and intuitive interface for creating, viewing, updating, and deleting bugs.

## Features

- **Create, Read, Update, Delete (CRUD)** functionality for bugs.
- **Dashboard** to view bug statistics.
- **Filtering and Sorting** of bugs.
- **User-friendly interface** with a clean and modern design.

## Technologies Used

- **MongoDB** as the database.
- **Express.js** for the backend API.
- **React** for the frontend user interface.
- **Node.js** as the runtime environment.
- **Bootstrap** for styling.

## Prerequisites

Before you begin, ensure you have met the following requirements:

- You have installed the latest version of [Node.js and npm](https://nodejs.org/en/download/).
- You have a running instance of [MongoDB](https://www.mongodb.com/try/download/community).

## Installation

To install the application, follow these steps:

1. Clone the repository:

```bash
git clone https://github.com/your-username/bug-trackr.git
```

2. Install the server dependencies:

```bash
cd server
npm install
```

3. Install the client dependencies:

```bash
cd ../client
npm install
```

## Running the Application

To run the application, you will need to start both the server and the client.

1. Start the server:

```bash
cd server
npm start
```

The server will start on port 5000.

2. Start the client:

```bash
cd ../client
npm start
```

The client will start on port 3000.

You can now access the application in your browser at http://localhost:3000.

## Project Structure

The project is divided into two main parts: the `server` and the `client`.

- The `server` directory contains the backend API, built with Express.js and Node.js. It handles all the communication with the MongoDB database.
- The `client` directory contains the frontend user interface, built with React. It provides a user-friendly interface for interacting with the application.

## API Endpoints

The following API endpoints are available:

- `GET /bugs` - Get all bugs.
- `GET /bugs/:id` - Get a specific bug.
- `POST /bugs/add` - Add a new bug.
- `POST /bugs/update/:id` - Update a bug.
- `DELETE /bugs/:id` - Delete a bug.

## Contributing

Contributions are welcome! Please feel free to submit a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
