import { useState } from 'react';

export default function Tabs({ tabs = [], defaultTab = 0, children }) {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <div>
      <div className='flex flex-wrap gap-2 rounded-full border border-slate-200 bg-slate-50 p-2 dark:border-slate-800 dark:bg-slate-900'>
        {tabs.map((tab, index) => (
          <button
            key={tab}
            onClick={() => setActiveTab(index)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${activeTab === index ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'}`}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className='mt-6'>{children?.[activeTab] || null}</div>
    </div>
  );
}
