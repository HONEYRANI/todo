import { useEffect, useMemo, useState } from 'react';
import './App.css';

const FILTERS = ['All', 'Active', 'Completed'];

function App() {
    const [todos, setTodos] = useState([]);
    const [task, setTask] = useState('');
    const [filter, setFilter] = useState('All');

    useEffect(() => {
        const stored = localStorage.getItem('todo-app-items');
        if (stored) setTodos(JSON.parse(stored));
    }, []);

    useEffect(() => {
        localStorage.setItem('todo-app-items', JSON.stringify(todos));
    }, [todos]);

    const addTodo = (event) => {
        event.preventDefault();
        const trimmed = task.trim();
        if (!trimmed) return;
        setTodos((current) => [
            ...current,
            { id: Date.now(), text: trimmed, done: false },
        ]);
        setTask('');
    };

    const toggleTodo = (id) => {
        setTodos((current) =>
            current.map((todo) =>
                todo.id === id ? { ...todo, done: !todo.done } : todo
            )
        );
    };

    const removeTodo = (id) => {
        setTodos((current) => current.filter((todo) => todo.id !== id));
    };

    const clearCompleted = () => {
        setTodos((current) => current.filter((todo) => !todo.done));
    };

    const filteredTodos = useMemo(() => {
        if (filter === 'Active') return todos.filter((todo) => !todo.done);
        if (filter === 'Completed') return todos.filter((todo) => todo.done);
        return todos;
    }, [todos, filter]);

    const activeCount = todos.filter((todo) => !todo.done).length;

    return (
        <div className="App">
            <header className="App-header">
                <div className="badge">Todo</div>
                <h1>Simple task manager</h1>
                <p>Track your day with a calm light interface.</p>
            </header>

            <form className="todo-form" onSubmit={addTodo}>
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Add a new task"
                    aria-label="New todo"
                />
                <button type="submit">Add</button>
            </form>

            <section className="todo-list-wrapper">
                {filteredTodos.length === 0 ? (
                    <div className="empty-state">
                        <strong>No items yet</strong>
                        <span>Use the input above to add your first task.</span>
                    </div>
                ) : (
                    <ul className="todo-list">
                        {filteredTodos.map((todo) => (
                            <li
                                key={todo.id}
                                className={`todo-item ${todo.done ? 'completed' : ''}`}
                            >
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={todo.done}
                                        onChange={() => toggleTodo(todo.id)}
                                    />
                                    <span>{todo.text}</span>
                                </label>
                                <button
                                    type="button"
                                    className="delete-button"
                                    onClick={() => removeTodo(todo.id)}
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </section>

            <footer className="todo-footer">
                <div className="count">{activeCount} task{activeCount === 1 ? '' : 's'} left</div>
                <div className="filters">
                    {FILTERS.map((item) => (
                        <button
                            key={item}
                            type="button"
                            className={`filter-button ${filter === item ? 'active' : ''}`}
                            onClick={() => setFilter(item)}
                        >
                            {item}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    className="clear-button"
                    onClick={clearCompleted}
                    disabled={!todos.some((todo) => todo.done)}
                >
                    Clear completed
                </button>
            </footer>
        </div>
    );
}

export default App;
