import React from 'react';
import { Calendar, CheckCircle, Trash2, Edit, Check } from 'lucide-react';

const TaskCard = ({ task, onToggleStatus, onEdit, onDelete }) => {
  const { _id, title, description, status, priority, dueDate } = task;

  // Format date nicely
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Status-based color mapping
  const statusConfig = {
    completed: {
      badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
      cardBorder: 'border-slate-800/80',
      opacity: 'opacity-70'
    },
    pending: {
      badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
      cardBorder: 'border-slate-700/60',
      opacity: 'opacity-100'
    }
  };

  // Priority-based color mapping
  const priorityConfig = {
    high: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    low: 'bg-sky-500/10 text-sky-400 border-sky-500/20'
  };

  return (
    <div
      className={`bg-slate-800 border ${statusConfig[status]?.cardBorder || 'border-slate-700/60'} ${statusConfig[status]?.opacity || 'opacity-100'} rounded-2xl p-5 shadow-lg hover:shadow-xl hover:border-slate-600 transition duration-200 flex flex-col justify-between`}
    >
      <div>
        {/* Badges and Quick Toggle */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusConfig[status]?.badge || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}
            >
              {status}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${priorityConfig[priority] || 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}
            >
              {priority}
            </span>
          </div>

          {/* Quick Mark Complete Button */}
          <button
            onClick={() => onToggleStatus && onToggleStatus(_id)}
            className={`h-6 w-6 rounded-full border flex items-center justify-center transition duration-200 ${
              status === 'completed'
                ? 'bg-emerald-500 border-emerald-500 text-slate-900 hover:bg-emerald-400 hover:border-emerald-400'
                : 'border-slate-500 text-transparent hover:border-emerald-400 hover:text-emerald-400/50'
            }`}
            title={status === 'completed' ? 'Mark Pending' : 'Mark Completed'}
          >
            {status === 'completed' ? <Check className="h-4 w-4 stroke-[3]" /> : <Check className="h-3 w-3" />}
          </button>
        </div>

        {/* Title and Description */}
        <h3
          className={`text-lg font-bold text-slate-50 truncate ${
            status === 'completed' ? 'line-through text-slate-400' : ''
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-sm text-slate-300 mt-1 line-clamp-3 min-h-[3rem] ${
            status === 'completed' ? 'text-slate-500' : ''
          }`}
        >
          {description || 'No description provided.'}
        </p>
      </div>

      {/* Card Footer */}
      <div className="border-t border-slate-700/60 mt-4 pt-4 flex items-center justify-between text-slate-400 text-xs">
        {/* Due Date Indicator */}
        <div className="flex items-center space-x-1">
          <Calendar className="h-4 w-4" />
          <span>{formatDate(dueDate)}</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-1">
          {onEdit && (
            <button
              onClick={() => onEdit(task)}
              className="p-1.5 rounded-lg hover:text-indigo-400 hover:bg-indigo-500/10 transition"
              title="Edit Task"
            >
              <Edit className="h-4 w-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(_id)}
              className="p-1.5 rounded-lg hover:text-rose-400 hover:bg-rose-500/10 transition"
              title="Delete Task"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskCard;
