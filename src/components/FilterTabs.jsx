export default function FilterTabs({ activeFilter, setActiveFilter, counts }) {
    const tabs = [
        { id: 'all', label: 'All', count: counts.all },
        { id: 'active', label: 'Active', count: counts.active },
        { id: 'completed', label: 'Done', count: counts.completed },
    ];

    return (
        <div className="flex items-center gap-4 mb-6" role="tablist">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`
            px-6 py-2 rounded-full font-medium transition-colors flex items-center gap-2
            ${activeFilter === tab.id
                            ? 'bg-white text-blue-600 shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'}
          `}
                    role="tab"
                    aria-selected={activeFilter === tab.id}
                >
                    {tab.label}
                    {tab.convert && (<span className="bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">{tab.count}</span>)}
                    {/* The UI screenshot shows specific styling for the active count badge vs inactive. 
               Let's match the screenshot more closely.
               Active "All" tab has blue badge with white text.
               Inactive tabs just show number.
           */}
                    <span className={`
             text-xs px-2 py-0.5 rounded-full
             ${activeFilter === tab.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-200 text-gray-600'}
           `}>
                        {tab.count}
                    </span>
                </button>
            ))}
        </div>
    );
}
