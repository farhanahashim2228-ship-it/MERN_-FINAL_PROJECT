import React, { useState, useEffect } from 'react';
import api from '../services/axiosInstance';
import TaskCard from '../components/TaskCard';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmModal from '../components/ConfirmModal';
import { Plus, Inbox, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  // Search and Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get('/tasks');
      setTasks(response.data.data || []);
    } catch (err) {
      setError('Failed to load tasks.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Derived state for filtering and searching
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (task.description && task.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesFilter = activeFilter === 'all' || task.status === activeFilter;
    return matchesSearch && matchesFilter;
  });

  const counts = {
    all: tasks.length,
    pending: tasks.filter(t => t.status === 'pending').length,
    'in-progress': tasks.filter(t => t.status === 'in-progress').length,
    completed: tasks.filter(t => t.status === 'completed').length,
  };

  const tabs = [
    { id: 'all', label: 'All Tasks' },
    { id: 'pending', label: 'Pending' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'completed', label: 'Completed' },
  ];

  // Handlers
  const handleToggleStatus = async (id) => {
    const task = tasks.find(t => t._id === id);
    if (!task) return;
    
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    
    setTasks(tasks.map(t => t._id === id ? { ...t, status: newStatus } : t));
    
    try {
      await api.put(`/tasks/${id}`, { status: newStatus });
      toast.success(`Task marked as ${newStatus}`);
    } catch (err) {
      toast.error('Failed to update task status');
      setTasks(tasks.map(t => t._id === id ? { ...t, status: task.status } : t));
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsFormOpen(true);
  };

  const handleDeleteClick = (id) => {
    setTaskToDelete(id);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await api.delete(`/tasks/${taskToDelete}`);
      setTasks(tasks.filter(t => t._id !== taskToDelete));
      toast.success('Task deleted successfully');
    } catch (err) {
      toast.error('Failed to delete task');
      setError('Failed to delete task.');
    } finally {
      setIsConfirmOpen(false);
      setTaskToDelete(null);
    }
  };

  const handleFormSubmit = async (formData) => {
    try {
      if (editingTask) {
        const response = await api.put(`/tasks/${editingTask._id}`, formData);
        setTasks(tasks.map(t => t._id === editingTask._id ? response.data.data : t));
        toast.success('Task updated successfully');
      } else {
        const response = await api.post('/tasks', formData);
        setTasks([response.data.data, ...tasks]);
        toast.success('Task created successfully');
      }
      setIsFormOpen(false);
      setEditingTask(null);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to save task. Please check your inputs.');
      setError('Failed to save task. Please check your inputs.');
    }
  };

  const openCreateModal = () => {
    setEditingTask(null);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500 relative">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-50 tracking-tight">Your Tasks</h1>
          <p className="text-slate-400 mt-1">Manage and track your progress.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center justify-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 transition duration-200"
        >
          <Plus className="h-5 w-5" />
          <span>Add Task</span>
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      {/* Search and Filters */}
      <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative w-full md:w-96">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-slate-500" />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl whitespace-nowrap transition duration-200 ${
                activeFilter === tab.id
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30 font-semibold'
                  : 'text-slate-400 hover:bg-slate-700/50 hover:text-slate-200 border border-transparent font-medium'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-0.5 rounded-md text-xs ${
                activeFilter === tab.id ? 'bg-indigo-500/30' : 'bg-slate-700'
              }`}>
                {counts[tab.id]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
        </div>
      ) : tasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh] bg-slate-800/40 border-2 border-slate-700/50 rounded-3xl p-8 text-center border-dashed">
          <div className="bg-slate-800 p-6 rounded-full mb-5 shadow-inner">
            <Inbox className="h-12 w-12 text-slate-400" />
          </div>
          <h3 className="text-xl font-bold text-slate-50 mb-2">No tasks yet</h3>
          <p className="text-slate-400 max-w-sm mb-6">
            Get started by creating a new task to keep track of your work.
          </p>
          <button
            onClick={openCreateModal}
            className="inline-flex items-center space-x-2 bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded-lg font-medium transition duration-200"
          >
            <Plus className="h-4 w-4" />
            <span>Create your first task</span>
          </button>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[30vh] bg-slate-800/20 border border-slate-700/30 rounded-3xl p-8 text-center">
          <Filter className="h-10 w-10 text-slate-500 mb-3" />
          <h3 className="text-lg font-bold text-slate-300 mb-1">No tasks match your filters</h3>
          <p className="text-slate-500">Try adjusting your search query or changing the filter tab.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onToggleStatus={handleToggleStatus}
              onEdit={handleEdit}
              onDelete={handleDeleteClick}
            />
          ))}
        </div>
      )}

      {/* Modals */}
      <TaskFormModal
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingTask(null); }}
        onSubmit={handleFormSubmit}
        initialData={editingTask}
      />

      <ConfirmModal
        isOpen={isConfirmOpen}
        onClose={() => { setIsConfirmOpen(false); setTaskToDelete(null); }}
        onConfirm={handleConfirmDelete}
        title="Delete Task"
        message="Are you sure you want to delete this task? This action cannot be undone."
      />
    </div>
  );
};

export default Tasks;
