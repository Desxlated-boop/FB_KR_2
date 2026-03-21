import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { auth } from '../services/api';

function Register() {
    const [formData, setFormData] = useState({ email: '', first_name: '', last_name: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await auth.register(formData);
            setSuccess('Регистрация успешна! Теперь войдите');
        } catch (err) {
            setError(err.response?.data?.error || 'Ошибка регистрации');
        }
    };

    return (
        <div className="form-container">
            <h2>Регистрация</h2>
            {error && <div style={{ color: 'red', marginBottom: 10 }}>{error}</div>}
            {success && <div style={{ color: 'green', marginBottom: 10 }}>{success}</div>}
            <form onSubmit={handleSubmit}>
                <input type="text" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
                <input type="text" name="first_name" placeholder="Имя" value={formData.first_name} onChange={handleChange} required />
                <input type="text" name="last_name" placeholder="Фамилия" value={formData.last_name} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Пароль" value={formData.password} onChange={handleChange} required />
                <button type="submit">Зарегистрироваться</button>
            </form>
            <p style={{ marginTop: 15, textAlign: 'center' }}>
                Уже есть аккаунт? <Link to="/login">Войти</Link>
            </p>
        </div>
    );
}

export default Register;