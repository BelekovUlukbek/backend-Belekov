import { useState, useEffect } from 'react';
import api from './api/axiosInstance';

function App() {
    const [projects, setProjects] = useState([]);
    const [role, setRole] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [editId, setEditId] = useState(null);

    async function getProjects() {
        const res = await api.get('/projects');
        setProjects(res.data);
    }

    async function getUser() {
        const res = await api.get('/auth/me');
        setRole((res.data.user || res.data).role);
    }

    useEffect(() => {
        getProjects().catch(() => alert('Ошибка загрузки'));

        if (localStorage.getItem('token')) {
            getUser().catch(() => localStorage.removeItem('token'));
        }
    }, []);

    async function register() {
        try {
            await api.post('/auth/register', { name, email, password });
            alert('Регистрация успешна');
        } catch {
            alert('Ошибка регистрации');
        }
    }

    async function login() {
        try {
            const res = await api.post('/auth/login', { email, password });
            localStorage.setItem('token', res.data.token);
            await getUser();
            setPassword('');
        } catch {
            alert('Ошибка входа');
        }
    }

    function logout() {
        localStorage.removeItem('token');
        setRole('');
        setEditId(null);
        setTitle('');
        setDescription('');
    }

    async function saveProject() {
        try {
            if (editId) {
                await api.put('/projects/' + editId, { title, description });
            } else {
                await api.post('/projects', { title, description });
            }

            setTitle('');
            setDescription('');
            setEditId(null);
            await getProjects();
        } catch {
            alert('Ошибка сохранения');
        }
    }

    function editProject(project) {
        setEditId(project._id);
        setTitle(project.title);
        setDescription(project.description || '');
    }

    async function deleteProject(id) {
        if (!confirm('Удалить проект?')) return;

        try {
            await api.delete('/projects/' + id);
            await getProjects();
        } catch {
            alert('Ошибка удаления');
        }
    }

    return (
        <div className="container mt-4">
            <h1>Белеков Улукбек</h1>
            <p>Backend Developer</p>

            {!role ? (
                <div className="mb-4">
                    <input className="form-control mb-2"
                        placeholder="Имя"
                        value={name}
                        onChange={e => setName(e.target.value)} />

                    <input className="form-control mb-2"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)} />

                    <input className="form-control mb-2"
                        type="password"
                        placeholder="Пароль"
                        value={password}
                        onChange={e => setPassword(e.target.value)} />

                    <button className="btn btn-primary me-2" onClick={login}>
                        Войти
                    </button>

                    <button className="btn btn-secondary" onClick={register}>
                        Регистрация
                    </button>
                </div>
            ) : (
                <p>
                    Роль: {role}
                    <button className="btn btn-dark ms-3" onClick={logout}>
                        Выйти
                    </button>
                </p>
            )}

            {role === 'admin' && (
                <div className="mb-4">
                    <input className="form-control mb-2"
                        placeholder="Название проекта"
                        value={title}
                        onChange={e => setTitle(e.target.value)} />

                    <textarea className="form-control mb-2"
                        placeholder="Описание"
                        value={description}
                        onChange={e => setDescription(e.target.value)} />

                    <button className="btn btn-success" onClick={saveProject}>
                        {editId ? 'Сохранить' : 'Добавить'}
                    </button>
                </div>
            )}

            <h2>Мои проекты</h2>

            <div className="row">
                {projects.map(project => (
                    <div className="col-md-4 mb-3" key={project._id}>
                        <div className="card p-3">
                            <h4>{project.title}</h4>
                            <p>{project.description}</p>

                            {role === 'admin' && (
                                <div>
                                    <button className="btn btn-warning me-2"
                                        onClick={() => editProject(project)}>
                                        Изменить
                                    </button>

                                    <button className="btn btn-danger"
                                        onClick={() => deleteProject(project._id)}>
                                        Удалить
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;