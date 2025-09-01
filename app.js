// Backend Server Simulation (Express.js-like functionality)
class BackendServer {
    constructor() {
        this.loadFromStorage();
    }

    loadFromStorage() {
        const stored = localStorage.getItem('taskManagerData');
        if (stored) {
            const data = JSON.parse(stored);
            this.tasks = data.tasks || [];
            this.nextId = data.nextId || 1;
        } else {
            this.tasks = [
                { id: 1, title: 'Create project plan', description: 'Outline the project requirements and timeline', priority: 'high', completed: false, dueDate: '2024-12-31', createdAt: new Date().toISOString() },
                { id: 2, title: 'Design UI mockups', description: 'Create wireframes and design prototypes', priority: 'medium', completed: false, dueDate: '2024-12-25', createdAt: new Date().toISOString() },
                { id: 3, title: 'Set up development environment', description: 'Install necessary tools and dependencies', priority: 'high', completed: true, dueDate: '2024-12-20', createdAt: new Date().toISOString() }
            ];
            this.nextId = 4;
        }
    }

    saveToStorage() {
        localStorage.setItem('taskManagerData', JSON.stringify({
            tasks: this.tasks,
            nextId: this.nextId
        }));
    }

    // Simulate network delay
    simulateDelay() {
        return new Promise(resolve => setTimeout(resolve, 100 + Math.random() * 400));
    }

    // Get all tasks with optional filtering
    async getTasks(filters = {}) {
        await this.simulateDelay();
        
        let filteredTasks = [...this.tasks];
        
        if (filters.priority && filters.priority !== 'all') {
            filteredTasks = filteredTasks.filter(task => task.priority === filters.priority);
        }
        
        if (filters.completed !== undefined) {
            filteredTasks = filteredTasks.filter(task => task.completed === filters.completed);
        }

        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filteredTasks = filteredTasks.filter(task => 
                task.title.toLowerCase().includes(searchLower) ||
                task.description.toLowerCase().includes(searchLower)
            );
        }
        
        // Sort by due date and priority
        filteredTasks.sort((a, b) => {
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            if (a.dueDate && b.dueDate) {
                return new Date(a.dueDate) - new Date(b.dueDate);
            }
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
        
        return filteredTasks;
    }

    // Create a new task
    async createTask(taskData) {
        await this.simulateDelay();
        
        const newTask = {
            id: this.nextId++,
            title: taskData.title,
            description: taskData.description,
            priority: taskData.priority,
            dueDate: taskData.dueDate,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.tasks.push(newTask);
        this.saveToStorage();
        return newTask;
    }

    // Update an existing task
    async updateTask(id, updates) {
        await this.simulateDelay();
        
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        
        if (taskIndex === -1) {
            throw new Error('Task not found');
        }
        
        this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updates, updatedAt: new Date().toISOString() };
        this.saveToStorage();
        return this.tasks[taskIndex];
    }

    // Delete a task
    async deleteTask(id) {
        await this.simulateDelay();
        
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        
        if (taskIndex === -1) {
            throw new Error('Task not found');
        }
        
        this.tasks.splice(taskIndex, 1);
        this.saveToStorage();
        return { success: true };
    }

    // Get task statistics
    getStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const overdue = this.tasks.filter(t => !t.completed && t.dueDate && new Date(t.dueDate) < new Date()).length;
        const highPriority = this.tasks.filter(t => !t.completed && t.priority === 'high').length;
        
        return { total, completed, overdue, highPriority, pending: total - completed };
    }
}

// Frontend React Components
const { useState, useEffect, useCallback } = React;

// Task Form Component
function TaskForm({ onSubmit, editingTask, onCancelEdit, loading }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [errors, setErrors] = useState({});
    
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setPriority(editingTask.priority);
            setDueDate(editingTask.dueDate || '');
        }
    }, [editingTask]);

    const validateForm = () => {
        const newErrors = {};
        if (!title.trim()) newErrors.title = 'Title is required';
        if (dueDate && new Date(dueDate) < new Date().setHours(0,0,0,0)) {
            newErrors.dueDate = 'Due date cannot be in the past';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            dueDate: dueDate || null
        });
        
        setTitle('');
        setDescription('');
        setPriority('medium');
        setDueDate('');
        setErrors({});
    };
    
    const handleCancel = () => {
        onCancelEdit();
        setTitle('');
        setDescription('');
        setPriority('medium');
        setDueDate('');
        setErrors({});
    };
    
    return (
        <div className="task-form">
            <h2>{editingTask ? 'Edit Task' : 'Add New Task'}</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className={errors.title ? 'error' : ''}
                        required
                    />
                    {errors.title && <span className="error-message">{errors.title}</span>}
                </div>
                
                <div className="form-group">
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows="3"
                    />
                </div>
                
                <div className="form-group">
                    <label htmlFor="priority">Priority</label>
                    <select
                        id="priority"
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="dueDate">Due Date</label>
                    <input
                        type="date"
                        id="dueDate"
                        value={dueDate}
                        onChange={(e) => setDueDate(e.target.value)}
                        className={errors.dueDate ? 'error' : ''}
                    />
                    {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
                </div>
                
                <div className="form-group">
                    <button type="submit" disabled={loading}>
                        {loading ? 'Processing...' : (editingTask ? 'Update Task' : 'Add Task')}
                    </button>
                    {editingTask && (
                        <button type="button" onClick={handleCancel} className="btn-cancel">
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}

// Task Item Component
function TaskItem({ task, onEdit, onDelete, onToggleComplete }) {
    const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();
    const isDueSoon = task.dueDate && !task.completed && new Date(task.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000);

    const handleDelete = () => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return null;
        return new Date(dateString).toLocaleDateString();
    };

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''} ${isDueSoon ? 'due-soon' : ''}`}>
            <div className="task-header">
                <div className="task-title">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleComplete(task.id)}
                        className="task-checkbox"
                    />
                    <span className={task.completed ? 'completed-text' : ''}>{task.title}</span>
                </div>
                <div className="task-meta">
                    <span className={`task-priority priority-${task.priority}`}>
                        {task.priority}
                    </span>
                    {task.dueDate && (
                        <span className={`due-date ${isOverdue ? 'overdue-text' : isDueSoon ? 'due-soon-text' : ''}`}>
                            Due: {formatDate(task.dueDate)}
                        </span>
                    )}
                </div>
            </div>
            
            {task.description && (
                <div className="task-description">
                    {task.description}
                </div>
            )}
            
            <div className="task-actions">
                <button className="btn-edit" onClick={() => onEdit(task)} disabled={task.completed}>
                    Edit
                </button>
                <button className="btn-delete" onClick={handleDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
}

// Search Component
function SearchBar({ onSearch, searchTerm }) {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => onSearch(e.target.value)}
                className="search-input"
            />
        </div>
    );
}

// Statistics Component
function TaskStats({ stats }) {
    return (
        <div className="task-stats">
            <div className="stat-item">
                <span className="stat-number">{stats.total}</span>
                <span className="stat-label">Total</span>
            </div>
            <div className="stat-item">
                <span className="stat-number">{stats.pending}</span>
                <span className="stat-label">Pending</span>
            </div>
            <div className="stat-item">
                <span className="stat-number">{stats.completed}</span>
                <span className="stat-label">Completed</span>
            </div>
            <div className="stat-item">
                <span className="stat-number">{stats.overdue}</span>
                <span className="stat-label">Overdue</span>
            </div>
            <div className="stat-item">
                <span className="stat-number">{stats.highPriority}</span>
                <span className="stat-label">High Priority</span>
            </div>
        </div>
    );
}

// Task List Component
function TaskList({ tasks, onEdit, onDelete, onToggleComplete, filters, onFilterChange, stats, loading }) {
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    
    useEffect(() => {
        onFilterChange({
            priority: priorityFilter,
            completed: statusFilter === 'all' ? undefined : statusFilter === 'completed',
            search: searchTerm
        });
    }, [priorityFilter, statusFilter, searchTerm, onFilterChange]);
    
    return (
        <div className="task-list">
            <h2>Tasks</h2>
            
            <TaskStats stats={stats} />
            
            <SearchBar onSearch={setSearchTerm} searchTerm={searchTerm} />
            
            <div className="filter-controls">
                <div className="form-group">
                    <label htmlFor="priority-filter">Priority</label>
                    <select
                        id="priority-filter"
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                        <option value="all">All Priorities</option>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                    </select>
                </div>
                
                <div className="form-group">
                    <label htmlFor="status-filter">Status</label>
                    <select
                        id="status-filter"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Tasks</option>
                        <option value="active">Active</option>
                        <option value="completed">Completed</option>
                    </select>
                </div>
            </div>
            
            {loading ? (
                <div className="loading-state">
                    <p>Loading tasks...</p>
                </div>
            ) : tasks.length === 0 ? (
                <div className="empty-state">
                    <p>No tasks found. {searchTerm ? 'Try adjusting your search or filters.' : 'Add a new task to get started!'}</p>
                </div>
            ) : (
                <div className="tasks-container">
                    {tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onToggleComplete={onToggleComplete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

// Main App Component
function App() {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [filters, setFilters] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [stats, setStats] = useState({ total: 0, completed: 0, overdue: 0, highPriority: 0, pending: 0 });
    const [server] = useState(new BackendServer());
    
    useEffect(() => {
        loadTasks();
    }, [filters]);

    useEffect(() => {
        setStats(server.getStats());
    }, [tasks, server]);
    
    const loadTasks = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const tasksData = await server.getTasks(filters);
            setTasks(tasksData);
        } catch (error) {
            console.error('Error loading tasks:', error);
            setError('Failed to load tasks. Please try again.');
        } finally {
            setLoading(false);
        }
    }, [filters, server]);
    
    const handleCreateTask = async (taskData) => {
        setLoading(true);
        setError(null);
        try {
            await server.createTask(taskData);
            await loadTasks();
        } catch (error) {
            console.error('Error creating task:', error);
            setError('Failed to create task. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    
    const handleUpdateTask = async (id, updates) => {
        setLoading(true);
        setError(null);
        try {
            await server.updateTask(id, updates);
            setEditingTask(null);
            await loadTasks();
        } catch (error) {
            console.error('Error updating task:', error);
            setError('Failed to update task. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    
    const handleDeleteTask = async (id) => {
        setLoading(true);
        setError(null);
        try {
            await server.deleteTask(id);
            await loadTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
            setError('Failed to delete task. Please try again.');
        } finally {
            setLoading(false);
        }
    };
    
    const handleToggleComplete = async (id) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            await handleUpdateTask(id, { completed: !task.completed });
        }
    };
    
    const handleEditTask = (task) => {
        setEditingTask(task);
    };
    
    const handleCancelEdit = () => {
        setEditingTask(null);
    };
    
    const handleSubmitTask = (taskData) => {
        if (editingTask) {
            handleUpdateTask(editingTask.id, taskData);
        } else {
            handleCreateTask(taskData);
        }
    };
    
    return (
        <div className="app">
            <header>
                <h1>Task Manager</h1>
                <p>Organize your tasks efficiently</p>
            </header>
            
            {error && (
                <div className="error-banner">
                    <span>{error}</span>
                    <button onClick={() => setError(null)} className="close-error">×</button>
                </div>
            )}
            
            <div className="container">
                <div className="main-content">
                    <TaskForm
                        onSubmit={handleSubmitTask}
                        editingTask={editingTask}
                        onCancelEdit={handleCancelEdit}
                        loading={loading}
                    />
                    
                    <TaskList
                        tasks={tasks}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onToggleComplete={handleToggleComplete}
                        filters={filters}
                        onFilterChange={setFilters}
                        stats={stats}
                        loading={loading}
                    />
                </div>
            </div>
        </div>
    );
}

// Render the App
ReactDOM.createRoot(document.getElementById('root')).render(<App />);