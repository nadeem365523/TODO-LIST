import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function TodoInput({ onAdd }) {
    const [text, setText] = useState('');
    const [priority, setPriority] = useState('Medium');
    const [category, setCategory] = useState('Personal');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onAdd({ text, priority, category });
            setText('');
            // Resetting priority and category is optional, user might want to add multiple similar tasks
        }
    };

    return (
        <form onSubmit={handleSubmit} className="mb-8">
            <div className="flex gap-4 mb-4">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="What needs to be done?"
                    className="flex-1 p-4 rounded-xl border-none shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-gray-700 placeholder-gray-400 bg-white"
                />
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-xl shadow-md transition-colors flex items-center justify-center aspect-square"
                    aria-label="Add task"
                >
                    <Plus size={24} />
                </button>
            </div>

            <div className="flex gap-3">
                {/* Priority Dropdown */}
                <div className="relative">
                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                        className="appearance-none bg-white py-2 pl-4 pr-10 rounded-lg shadow-sm text-sm font-medium text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 border-none"
                    >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                    <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none text-blue-500 text-xs">▼</div>
                    <div className={`absolute top-1/2 left-2 -translate-y-1/2 w-2 h-2 rounded-full ${priority === 'High' ? 'bg-red-500' : priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                </div>

                {/* Category Dropdown */}
                <div className="relative">
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="appearance-none bg-white py-2 pl-4 pr-10 rounded-lg shadow-sm text-sm font-medium text-gray-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500 border-none"
                    >
                        <option value="Personal">Personal</option>
                        <option value="Work">Work</option>
                        <option value="Shopping">Shopping</option>
                        <option value="Health">Health</option>
                    </select>
                    <div className="absolute top-1/2 right-3 -translate-y-1/2 pointer-events-none text-gray-400 text-xs">▼</div>
                </div>
            </div>
        </form>
    );
}
