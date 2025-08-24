// Backend Server Simulation (Express.js-like functionality)
class BackendServer {
    constructor() {
        this.tasks = [
            { id: 1, title: 'Create project plan', description: 'Outline the project requirements and timeline', priority: 'high', completed: false },
            { id: 2, title: 'Design UI mockups', description: 'Create wireframes and design prototypes', priority: 'medium', completed: false },
            { id: 3, title: 'Set up development environment', description: 'Install necessary tools and dependencies', priority: 'high', completed: true }
        ];
        this.nextId = 4;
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
            completed: false
        };
        
        this.tasks.push(newTask);
        return newTask;
    }

    // Update an existing task
    async updateTask(id, updates) {
        await this.simulateDelay();
        
        const taskIndex = this.tasks.findIndex(task => task.id === id);
        
        if (taskIndex === -1) {
            throw new Error('Task not found');
        }
        
        this.tasks[taskIndex] = { ...this.tasks[taskIndex], ...updates };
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
        return { success: true };
    }
}

// Frontend React Components
const { useState, useEffect } = React;

// Task Form Component
function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    
    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
            setPriority(editingTask.priority);
        }
    }, [editingTask]);
    
    const handleSubmit = (e) => {
        e.preventDefault();
        
        if (!title.trim()) return;
        
        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority
        });
        
        setTitle('');
        setDescription('');
        setPriority('medium');
    };
    
    const handleCancel = () => {
        onCancelEdit();
        setTitle('');
        setDescription('');
        setPriority('medium');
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
                        required
                    />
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
                    <button type="submit">
                        {editingTask ? 'Update Task' : 'Add Task'}
                    </button>
                    {editingTask && (
                        <button type="button" onClick={handleCancel} style={{ marginLeft: '10px', backgroundColor: '#666' }}>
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
    return (
        <div className="task-item">
            <div className="task-header">
                <div className="task-title">
                    <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => onToggleComplete(task.id)}
                        style={{ marginRight: '10px' }}
                    />
                    {task.title}
                </div>
                <span className={`task-priority priority-${task.priority}`}>
                    {task.priority}
                </span>
            </div>
            
            <div className="task-description">
                {task.description}
            </div>
            
            <div className="task-actions">
                <button className="btn-edit" onClick={() => onEdit(task)}>
                    Edit
                </button>
                <button className="btn-delete" onClick={() => onDelete(task.id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

// Task List Component
function TaskList({ tasks, onEdit, onDelete, onToggleComplete, filters, onFilterChange }) {
    const [priorityFilter, setPriorityFilter] = useState('all');
    const [statusFilter, setStatusFilter] = useState('all');
    
    useEffect(() => {
        onFilterChange({
            priority: priorityFilter,
            completed: statusFilter === 'all' ? undefined : statusFilter === 'completed'
        });
    }, [priorityFilter, statusFilter, onFilterChange]);
    
    return (
        <div className="task-list">
            <h2>Tasks</h2>
            
            <div className="filter-controls">
                <div className="form-group">
                    <label htmlFor="priority-filter">Filter by Priority</label>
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
                    <label htmlFor="status-filter">Filter by Status</label>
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
            
            {tasks.length === 0 ? (
                <div className="empty-state">
                    <p>No tasks found. Add a new task to get started!</p>
                </div>
            ) : (
                tasks.map(task => (
                    <TaskItem
                        key={task.id}
                        task={task}
                        onEdit={onEdit}
                        onDelete={onDelete}
                        onToggleComplete={onToggleComplete}
                    />
                ))
            )}
        </div>
    );
}

// Main App Component
function App() {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [filters, setFilters] = useState({});
    const [server] = useState(new BackendServer());
    
    useEffect(() => {
        loadTasks();
    }, [filters]);
    
    const loadTasks = async () => {
        try {
            const tasksData = await server.getTasks(filters);
            setTasks(tasksData);
        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    };
    
    const handleCreateTask = async (taskData) => {
        try {
            await server.createTask(taskData);
            loadTasks();
        } catch (error) {
            console.error('Error creating task:', error);
        }
    };
    
    const handleUpdateTask = async (id, updates) => {
        try {
            await server.updateTask(id, updates);
            setEditingTask(null);
            loadTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };
    
    const handleDeleteTask = async (id) => {
        try {
            await server.deleteTask(id);
            loadTasks();
        } catch (error) {
            console.error('Error deleting task:', error);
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
            </header>
            
            <div className="container">
                <div className="main-content">
                    <TaskForm
                        onSubmit={handleSubmitTask}
                        editingTask={editingTask}
                        onCancelEdit={handleCancelEdit}
                    />
                    
                    <TaskList
                        tasks={tasks}
                        onEdit={handleEditTask}
                        onDelete={handleDeleteTask}
                        onToggleComplete={handleToggleComplete}
                        filters={filters}
                        onFilterChange={setFilters}
                    />
                </div>
            </div>
        </div>
    );
}

// Render the App
ReactDOM.createRoot(document.getElementById('root')).render(<App />);