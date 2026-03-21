import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../services/api';

function ProductForm() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ title: '', category: '', description: '', price: '' });
    const [image, setImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (id) {
            products.getOne(id).then(res => {
                setFormData({
                    title: res.data.title,
                    category: res.data.category,
                    description: res.data.description,
                    price: res.data.price
                });
            });
        }
    }, [id]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        const form = new FormData();
        form.append('title', formData.title);
        form.append('category', formData.category);
        form.append('description', formData.description);
        form.append('price', formData.price);
        if (image) form.append('image', image);

        try {
            if (id) {
                await products.update(id, form);
            } else {
                await products.create(form);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Ошибка сохранения');
            setLoading(false);
        }
    };

    return (
        <div className="form-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>{id ? 'Редактировать товар' : 'Добавить товар'}</h2>
                <button onClick={() => navigate('/')} style={{ background: '#6c757d' }}>
                    Закрыть
                </button>
            </div>
            {error && <div style={{ color: 'red', marginBottom: 10, padding: 10, background: '#ffeeee', borderRadius: 5 }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <input type="text" name="title" placeholder="Название *" value={formData.title} onChange={handleChange} required />
                <input type="text" name="category" placeholder="Категория *" value={formData.category} onChange={handleChange} required />
                <textarea name="description" placeholder="Описание (необязательно)" value={formData.description} onChange={handleChange} />
                <input type="number" name="price" placeholder="Цена *" value={formData.price} onChange={handleChange} required />
                <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                <button type="submit" disabled={loading}>{loading ? 'Сохранение...' : 'Сохранить'}</button>
            </form>
        </div>
    );
}

export default ProductForm;