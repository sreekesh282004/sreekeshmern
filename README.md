# Book Inventory Management System

This project is a full-stack application for managing a book inventory. It utilizes Node.js, Express, and MongoDB for the backend, and React.js for the frontend.

## Project Structure

```
book-inventory
├── backend
│   ├── src
│   │   ├── config
│   │   │   └── db.js
│   │   ├── controllers
│   │   │   └── bookController.js
│   │   ├── models
│   │   │   └── Book.js
│   │   ├── routes
│   │   │   └── bookRoutes.js
│   │   └── server.js
│   ├── package.json
│   └── README.md
├── frontend
│   ├── src
│   │   ├── components
│   │   │   ├── AddBookForm.js
│   │   │   ├── BookList.js
│   │   │   ├── EditBookModal.js
│   │   │   └── DeleteConfirmation.js
│   │   ├── services
│   │   │   └── api.js
│   │   ├── styles
│   │   │   └── index.css
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── README.md
└── README.md
```

## Backend Setup

1. Navigate to the `backend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Set up your MongoDB connection in `src/config/db.js`.
4. Start the server:
   ```
   npm start
   ```

## Frontend Setup

1. Navigate to the `frontend` directory.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the React application:
   ```
   npm start
   ```

## API Endpoints

- `POST /api/books` - Add a new book
- `GET /api/books` - Get all books
- `PUT /api/books/:id` - Update a book's details
- `DELETE /api/books/:id` - Delete a book

## Features

- Add, edit, and delete books
- View all books in a table format
- Responsive design with Material UI / Bootstrap / Custom CSS

## Additional Features (Optional)

- Search or filter books by genre or author
- Display total book count and out-of-stock books
- Dark mode toggle
- Toast notifications for success/error messages

## License

This project is licensed under the MIT License.