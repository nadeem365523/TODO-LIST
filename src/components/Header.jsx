import { CheckSquare } from 'lucide-react';

export default function Header() {
    return (
        <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue-600 p-2 rounded-xl text-white">
                <CheckSquare size={32} />
            </div>
            <div>
                <h1 className="text-3xl font-bold text-gray-900">Taskflow</h1>
                <p className="text-gray-500 font-medium">Stay organized, stay productive</p>
            </div>
        </div>
    );
}
