import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import './AdminPanel.css';

function AdminPanel({ user }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            const response = await adminService.getAllUsers();
            setUsers(response.data || []);
        } catch (err) {
            setError('Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteUser = async (userId) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await adminService.deleteUser(userId);
                setUsers(users.filter(u => u.id !== userId));
            } catch (err) {
                setError('Failed to delete user');
            }
        }
    };

    const handlePromoteUser = async (userId) => {
        try {
            await adminService.promoteToAdmin(userId);
            fetchUsers();
        } catch (err) {
            setError('Failed to promote user');
        }
    };

    return (
        <div className="admin-container">
            <h1>Admin Panel</h1>
            <p className="admin-subtitle">Manage users and system settings</p>

            {error && <div className="error-message">{error}</div>}

            <div className="admin-content">
                <h2>User Management</h2>

                {loading ? (
                    <p>Loading users...</p>
                ) : users.length === 0 ? (
                    <p>No users found</p>
                ) : (
                    <div className="users-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Email</th>
                                    <th>Roles</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td>{u.username}</td>
                                        <td>{u.email}</td>
                                        <td>
                                            {u.roles?.map(r => (
                                                <span key={r.id} className="role-badge">{r.name}</span>
                                            ))}
                                        </td>
                                        <td className="actions">
                                            {!u.roles?.some(r => r.name === 'ADMIN') && (
                                                <button
                                                    className="btn-promote"
                                                    onClick={() => handlePromoteUser(u.id)}
                                                >
                                                    Promote
                                                </button>
                                            )}
                                            {u.id !== user?.id && (
                                                <button
                                                    className="btn-delete"
                                                    onClick={() => handleDeleteUser(u.id)}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

export default AdminPanel;
