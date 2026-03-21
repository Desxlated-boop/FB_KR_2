import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../services/api';
import UserList from './UserList';

function ProductList({ user }) {
    const [productList, setProductList] = useState([]);
    const [filteredList, setFilteredList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showUsers, setShowUsers] = useState(false);
    const [searchId, setSearchId] = useState('');

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        if (searchId.trim() === '') {
            setFilteredList(productList);
        } else {
            const filtered = productList.filter(p => p.id === searchId.trim());
            setFilteredList(filtered);
        }
    }, [searchId, productList]);

    const loadProducts = async () => {
        try {
            const res = await products.getAll();
            setProductList(res.data);
            setFilteredList(res.data);
        } catch (err) {
            console.error('Error loading products', err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Удалить товар?')) {
            try {
                await products.delete(id);
                loadProducts();
                setSearchId('');
            } catch (err) {
                alert('Ошибка удаления');
            }
        }
    };

    const handleSearch = (e) => {
        setSearchId(e.target.value);
    };

    const clearSearch = () => {
        setSearchId('');
    };

    if (loading) return <div className="loading">Загрузка товаров...</div>;

    return (
        <div>
            <div className="search-bar">
                <input
                    type="text"
                    placeholder="Введите ID товара для поиска..."
                    value={searchId}
                    onChange={handleSearch}
                    className="search-input"
                />
                {searchId && (
                    <button onClick={clearSearch} className="clear-btn">
                        Очистить
                    </button>
                )}
                {searchId && filteredList.length === 0 && (
                    <span className="search-result">Товар не найден</span>
                )}
                {searchId && filteredList.length === 1 && (
                    <span className="search-result">Найден 1 товар</span>
                )}
            </div>

            {(user.role === 'seller' || user.role === 'admin') && (
                <div className="toolbar">
                    <Link to="/products/new"><button>+ Добавить товар</button></Link>
                    {user.role === 'admin' && (
                        <button onClick={() => setShowUsers(true)}>👥 Управление пользователями</button>
                    )}
                </div>
            )}

            <div className="products-grid">
                {filteredList.map(p => (
                    <div key={p.id} className="product-card">
                        <img src={`http://localhost:3001${p.image}`} alt={p.title} />
                        <div className="info">
                            <h3>{p.title}</h3>
                            <div className="category">{p.category}</div>
                            <div className="description">{p.description.substring(0, 100)}...</div>
                            <div className="price">{p.price} ₽</div>
                            <div className="product-id">ID: {p.id}</div>
                            {(user.role === 'seller' || user.role === 'admin') && (
                                <div className="actions">
                                    <Link to={`/products/edit/${p.id}`}><button>✏️ Редактировать</button></Link>
                                    {user.role === 'admin' && <button onClick={() => handleDelete(p.id)}>🗑️ Удалить</button>}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
            {showUsers && (
                <UserList user={user} onClose={() => setShowUsers(false)} />
            )}
        </div>
    );
}

export default ProductList;