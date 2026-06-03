import React, { useEffect, useState } from 'react';

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '40px auto',
    padding: '0 20px',
  },
  header: {
    background: '#2c3e50',
    color: 'white',
    padding: '20px 30px',
    borderRadius: '10px',
    marginBottom: '30px',
  },
  card: {
    background: '#f8f9fa',
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    padding: '20px',
    marginBottom: '15px',
  },
  button: {
    background: '#3498db',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    marginRight: '10px',
  },
  input: {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    width: '200px',
    marginRight: '10px',
    fontSize: '14px',
  },
  error: { color: 'red', marginTop: '10px' },
  success: { color: 'green', marginTop: '10px' },
  userRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 15px',
    background: 'white',
    borderRadius: '6px',
    marginBottom: '8px',
    border: '1px solid #e0e0e0',
  },
  badge: {
    background: '#27ae60',
    color: 'white',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
  },
};

export default function App() {
  const [users, setUsers]       = useState([]);
  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [message, setMessage]   = useState('');
  const [error, setError]       = useState('');
  const [health, setHealth]     = useState('checking...');

  // Check backend health
  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(d => setHealth(d.status))
      .catch(() => setHealth('offline ❌'));
  }, []);

  // Load users
  const loadUsers = () => {
    fetch('/api/users')
      .then(r => r.json())
      .then(setUsers)
      .catch(() => setError('فشل تحميل المستخدمين'));
  };

  useEffect(() => { loadUsers(); }, []);

  // Add user
  const addUser = () => {
    if (!name || !email) return setError('من فضلك ادخل الاسم والإيميل');
    setError('');
    fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email }),
    })
      .then(r => r.json())
      .then(() => {
        setMessage('تم إضافة المستخدم بنجاح ✅');
        setName('');
        setEmail('');
        loadUsers();
        setTimeout(() => setMessage(''), 3000);
      })
      .catch(() => setError('فشل إضافة المستخدم'));
  };

  // Delete user
  const deleteUser = (id) => {
    fetch(`/api/users/${id}`, { method: 'DELETE' })
      .then(() => loadUsers())
      .catch(() => setError('فشل حذف المستخدم'));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={{ margin: 0 }}>🚀 Three-Tier App</h1>
        <p style={{ margin: '8px 0 0', opacity: 0.8 }}>
          Backend Status: <strong>{health}</strong>
        </p>
      </div>

      {/* Add User Form */}
      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>إضافة مستخدم جديد</h3>
        <input
          style={styles.input}
          placeholder="الاسم"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <input
          style={styles.input}
          placeholder="الإيميل"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button style={styles.button} onClick={addUser}>إضافة</button>
        {error   && <p style={styles.error}>{error}</p>}
        {message && <p style={styles.success}>{message}</p>}
      </div>

      {/* Users List */}
      <div style={styles.card}>
        <h3 style={{ marginTop: 0 }}>قائمة المستخدمين ({users.length})</h3>
        {users.length === 0 ? (
          <p style={{ color: '#888' }}>لا يوجد مستخدمين بعد</p>
        ) : (
          users.map(u => (
            <div key={u.id} style={styles.userRow}>
              <div>
                <strong>{u.name}</strong>
                <span style={{ color: '#666', marginLeft: '10px' }}>{u.email}</span>
              </div>
              <div>
                <span style={styles.badge}>ID: {u.id}</span>
                <button
                  onClick={() => deleteUser(u.id)}
                  style={{ ...styles.button, background: '#e74c3c', marginLeft: '10px' }}
                >
                  حذف
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <p style={{ color: '#aaa', fontSize: '12px', textAlign: 'center' }}>
        Frontend → Nginx → Backend (Node.js) → PostgreSQL
      </p>
    </div>
  );
}
