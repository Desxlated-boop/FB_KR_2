import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import UserList from './components/UserList';
import { auth } from './services/api';
import './App.css';

function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            auth.getMe()
                .then(res => setUser(res.data))
                .catch(() => logout())
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const logout = () => {
        localStorage.clear();
        setUser(null);
        window.location.href = '/login';
    };

    if (loading) return <div className="loading">Загрузка...</div>;

    return (
        <BrowserRouter>
            <div className="app">
                <header>
                    <h1>MyShop</h1>
                    {user && (
                        <div className="user-info">
                            <span className="user-id">ID: {user.id}</span>
                            <span className="user-name">{user.first_name} {user.last_name}</span>
                            <span className={`role role-${user.role}`}>
                                {user.role === 'admin' ? 'Администратор' : user.role === 'seller' ? 'Продавец' : 'Пользователь'}
                            </span>
                            <button onClick={logout}>Выйти</button>
                        </div>
                    )}
                </header>
                <main>
                    <Routes>
                        <Route path="/login" element={!user ? <Login setUser={setUser} /> : <Navigate to="/" />} />
                        <Route path="/register" element={!user ? <Register /> : <Navigate to="/" />} />
                        <Route path="/" element={user ? <ProductList user={user} /> : <Navigate to="/login" />} />
                        <Route path="/products/new" element={user && (user.role === 'seller' || user.role === 'admin') ? <ProductForm /> : <Navigate to="/" />} />
                        <Route path="/products/edit/:id" element={user && (user.role === 'seller' || user.role === 'admin') ? <ProductForm /> : <Navigate to="/" />} />
                        <Route path="/users" element={user && user.role === 'admin' ? <UserList user={user} /> : <Navigate to="/" />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;