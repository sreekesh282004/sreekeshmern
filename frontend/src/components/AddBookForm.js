import React, { useState } from 'react';
import { addBook } from '../services/api';

const AddBookForm = ({ onBookAdded }) => {
    const [title, setTitle] = useState('');
    const [author, setAuthor] = useState('');
    const [genre, setGenre] = useState('');
    const [price, setPrice] = useState('');
    const [stock, setStock] = useState('');
    const [publishedYear, setPublishedYear] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newBook = {
            title,
            author,
            genre,
            price: Number(price),
            stock: Number(stock),
            publishedYear: Number(publishedYear),
        };

        try {
            const saved = await addBook(newBook);
            if (onBookAdded) onBookAdded(saved);
            else window.location.href = '/';
            clearForm();
        } catch (error) {
            console.error('Error adding book:', error);
        }
    };

    const clearForm = () => {
        setTitle('');
        setAuthor('');
        setGenre('');
        setPrice('');
        setStock('');
        setPublishedYear('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add New Book</h2>
            <div>
                <label>Title:</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>
            <div>
                <label>Author:</label>
                <input type="text" value={author} onChange={(e) => setAuthor(e.target.value)} required />
            </div>
            <div>
                <label>Genre:</label>
                <input type="text" value={genre} onChange={(e) => setGenre(e.target.value)} required />
            </div>
            <div>
                <label>Price:</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <div>
                <label>Stock:</label>
                <input type="number" value={stock} onChange={(e) => setStock(e.target.value)} />
            </div>
            <div>
                <label>Published Year:</label>
                <input type="number" value={publishedYear} onChange={(e) => setPublishedYear(e.target.value)} />
            </div>
            <button type="submit">Add Book</button>
        </form>
    );
};

export default AddBookForm;