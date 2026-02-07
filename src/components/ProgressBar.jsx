export default function ProgressBar({ completed, total }) {
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-semibold text-gray-700">
                    {completed} of {total} tasks completed
                </h2>
                <span className="text-xl font-bold text-gray-900">{percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}
