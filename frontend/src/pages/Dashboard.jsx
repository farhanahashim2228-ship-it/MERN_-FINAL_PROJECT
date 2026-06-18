import React, { useState, useEffect } from 'react';
import api from '../services/axiosInstance';
import { useAuth } from '../context/AuthContext';
import { CheckCircle2, Clock, ListTodo } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get('/tasks');
        setTasks(response.data.data || []);
      } catch (err) {
        setError('Failed to load tasks. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const pendingTasks = tasks.filter(task => task.status === 'pending').length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-50 tracking-tight">
            Welcome back, {user?.name || 'User'}!
          </h1>
          <p className="text-slate-400 mt-1">Here is a summary of your tasks.</p>
        </div>
        <Link 
          to="/tasks"
          className="inline-flex items-center justify-center bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-indigo-600/20 transition duration-200"
        >
          View All Tasks
        </Link>
      </div>
      
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {/* Total Tasks Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/60 p-6 rounded-2xl shadow-lg flex items-center space-x-5 hover:border-slate-600 transition duration-200">
          <div className="bg-indigo-500/20 p-4 rounded-2xl text-indigo-400">
            <ListTodo className="h-8 w-8" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Total Tasks</p>
            <h3 className="text-4xl font-extrabold text-slate-50">{totalTasks}</h3>
          </div>
        </div>

        {/* Completed Tasks Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/60 p-6 rounded-2xl shadow-lg flex items-center space-x-5 hover:border-slate-600 transition duration-200">
          <div className="bg-emerald-500/20 p-4 rounded-2xl text-emerald-400">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Completed</p>
            <h3 className="text-4xl font-extrabold text-slate-50">{completedTasks}</h3>
          </div>
        </div>

        {/* Pending Tasks Card */}
        <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700/60 p-6 rounded-2xl shadow-lg flex items-center space-x-5 hover:border-slate-600 transition duration-200">
          <div className="bg-amber-500/20 p-4 rounded-2xl text-amber-400">
            <Clock className="h-8 w-8" />
          </div>
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Pending</p>
            <h3 className="text-4xl font-extrabold text-slate-50">{pendingTasks}</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
