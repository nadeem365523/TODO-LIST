import { Check, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(todo.text);

    const priorityColors = {
        High: 'bg-red-500',
        Medium: 'bg-yellow-500',
        Low: 'bg-green-500',
    };

    const categoryStyles = {
        Personal: 'bg-blue-100 text-blue-700',
        Work: 'bg-purple-100 text-purple-700',
        Shopping: 'bg-orange-100 text-orange-700',
        Health: 'bg-green-100 text-green-700',
    };

    const handleEditSubmit = (e) => {
        e.preventDefault();
        onEdit(todo.id, editText);
        setIsEditing(false);
    };

    return (
        <div className="bg-white p-4 rounded-xl shadow-sm mb-3 flex items-start group relative overflow-hidden">
            {/* Priority Indicator Line */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${priorityColors[todo.priority] || 'bg-gray-300'}`}></div>

            {/* Checkbox */}
            <button
                onClick={() => onToggle(todo.id)}
                className={`ml-3 mt-1 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors 
          ${todo.completed
                        ? 'bg-blue-500 border-blue-500'
                        : 'border-gray-300 hover:border-blue-400'}`}
            >
                {todo.completed && <Check size={14} className="text-white" />}
            </button>

            {/* Content */}
            <div className="ml-4 flex-1">
                {isEditing ? (
                    <form onSubmit={handleEditSubmit}>
                        <input
                            type="text"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                            className="w-full text-lg font-medium text-gray-800 border-b border-blue-500 focus:outline-none mb-1"
                            autoFocus
                            onBlur={() => {
                                onEdit(todo.id, editText);
                                setIsEditing(false);
                            }}
                        />
                    </form>
                ) : (
                    <h3 className={`text-lg font-medium text-gray-800 transition-all ${todo.completed ? 'line-through text-gray-400' : ''}`}>
                        {todo.text}
                    </h3>
                )}

                <div className="flex items-center gap-2 mt-1">
                    <span className={`text-xs px-2 py-0.5 rounded-md font-medium ${categoryStyles[todo.category] || 'bg-gray-100 text-gray-600'}`}>
                        {todo.category}
                    </span>
                    <span className="text-xs text-gray-400">{todo.date}</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                    onClick={() => setIsEditing(true)}
                    className="text-gray-400 hover:text-blue-500"
                    title="Edit"
                >
                    <Edit2 size={18} />
                </button>
                <button
                    onClick={() => onDelete(todo.id)}
                    className="text-gray-400 hover:text-red-500"
                    title="Delete"
                >
                    <Trash2 size={18} />
                </button>
            </div>
        </div>
    );
}
