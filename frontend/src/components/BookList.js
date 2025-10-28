import React, { useEffect, useState } from 'react';
import { getAllBooks } from '../services/api';

const BookList = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const data = await getAllBooks();
                setBooks(data || []);
            } catch (error) {
                console.error('Error fetching books:', error);
            }
        };

        fetchBooks();
    }, []);

    // formatter for currency
    const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

    // summary counts
    const totalBooks = books.length;
    const outOfStock = books.reduce((c, b) => c + ((Number(b.stock) || 0) === 0 ? 1 : 0), 0);

    return (
        <div>
            <h2>Book Inventory</h2>
            <p>Total books: {totalBooks} — Out of stock: {outOfStock}</p>
            {books.length === 0 ? (
                <p>No books found.</p>
            ) : (
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Title</th>
                        <th>Author</th>
                        <th>Genre</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Published Year</th>
                    </tr>
                </thead>
                <tbody>
                    {books.map((book) => (
                        <tr key={book._id || book.id}>
                            <td>{book.title || '-'}</td>
                            <td>{book.author || '-'}</td>
                            <td>{book.genre || '-'}</td>
                            <td>{currency.format(Number(book.price) || 0)}</td>
                            <td>{Number(book.stock) || 0}</td>
                            <td>{book.publishedYear ? Number(book.publishedYear) : '-'}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}
        </div>
    );
};

export default BookList;