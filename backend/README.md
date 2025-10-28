# Book Inventory Backend

This is the backend part of the Book Inventory Management System built using Node.js, Express, and MongoDB.

## Project Structure

```
backend
├── src
│   ├── config
│   │   └── db.js          # Database connection logic
│   ├── controllers
│   │   └── bookController.js # CRUD operations for books
│   ├── models
│   │   └── Book.js        # Mongoose schema for Book model
│   ├── routes
│   │   └── bookRoutes.js  # Express routes for book inventory API
│   └── server.js          # Entry point of the backend application
├── package.json            # Backend dependencies and scripts
└── README.md               # Documentation for the backend
```

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up the database:**
   - Ensure you have MongoDB installed and running.
   - Update the database connection string in `src/config/db.js` if necessary.

4. **Run the server:**
   ```bash
   npm start
   ```

## API Endpoints

- **POST /api/books**: Add a new book
- **GET /api/books**: Retrieve all books
- **PUT /api/books/:id**: Update a book's details
- **DELETE /api/books/:id**: Delete a book

## License

This project is licensed under the MIT License.