import React, { useState, useEffect } from 'react';
import { users } from '../services/api';

function UserList({ user: currentUser, onClose }) {
    const [userList, setUserList] = useState([]);

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        const res = await users.getAll();
        setUserList(res.data);
    };

    const updateRole = async (id, role) => {
        await users.update(id, { role });
        loadUsers();
    };

    const blockUser = async (id) => {
        if (window.confirm('Заблокировать пользователя?')) {
            await users.block(id);
            loadUsers();
        }
    };

    return (
        <div className="users-modal" style={{ display: 'block' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h2>Управление пользователями</h2>
                <button onClick={onClose} style={{ background: '#6c757d', padding: '8px 16px' }}>
                    Закрыть
                </button>
            </div>
            <table className="users-table">
                <thead>
                    <tr>
                        <th>Email</th>
                        <th>Имя</th>
                        <th>Фамилия</th>
                        <th>Роль</th>
                        <th>Статус</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {userList.map(u => (
                        <tr key={u.id}>
                            <td>{u.email}</td>
                            <td>{u.first_name}</td>
                            <td>{u.last_name}</td>
                            <td>
                                <select value={u.role} onChange={(e) => updateRole(u.id, e.target.value)}>
                                    <option value="user">Пользователь</option>
                                    <option value="seller">Продавец</option>
                                    <option value="admin">Админ</option>
                                </select>
                            </td>
                            <td>{u.isActive ? 'Активен' : 'Заблокирован'}</td>
                            <td>
                                {u.isActive && u.id !== currentUser.id && (
                                    <button onClick={() => blockUser(u.id)}>Заблокировать</button>
                                )}
                                {u.id === currentUser.id && <span style={{ color: 'gray' }}>Вы</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default UserList;