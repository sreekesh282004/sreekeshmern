import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import EditBookModal from './components/EditBookModal';
import DeleteConfirmation from './components/DeleteConfirmation';
import './styles/index.css';

function App() {
    return (
        <Router>
            <div className="App">
                <h1>Book Inventory Management</h1>
                <Switch>
                    <Route path="/" exact component={BookList} />
                    <Route path="/add" component={AddBookForm} />
                    <Route path="/edit/:id" component={EditBookModal} />
                    <Route path="/delete/:id" component={DeleteConfirmation} />
                </Switch>
            </div>
        </Router>
    );
}

export default App;