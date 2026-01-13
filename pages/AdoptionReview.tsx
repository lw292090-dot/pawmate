
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_APPLICATIONS, MOCK_PETS } from '../constants';

const AdoptionReview: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pet = MOCK_PETS.find(p => p.id === id) || MOCK_PETS[0];
  const [filter, setFilter] = useState<'all' | 'new' | 'chatting' | 'processed'>('all');

  const filteredApps = filter === 'all' 
    ? MOCK_APPLICATIONS 
    : MOCK_APPLICATIONS.filter(a => a.status === filter);

  return (
    <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto bg-background-light dark:bg-background-dark pb-6">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 flex items-center bg-background-light/90 dark:bg-background-dark/90 backdrop-blur-md p-4 justify-between border-b border-gray-100 dark:border-white/5">
        <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-center rounded-full active:bg-gray-100 dark:active:bg-white/5">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center pr-10">领养申请审核</h2>
      </header>

      {/* Pet Summary Section */}
      <div className="px-4 pt-4 pb-2">
        <div className="flex items-center gap-4 bg-surface-light dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800">
          <img src={pet.images[0]} alt={pet.name} className="size-16 rounded-xl object-cover shrink-0" />
          <div className="flex flex-col justify-center flex-1">
            <div className="flex items-center gap-2 mb-1">
              <p className="text-base font-bold line-clamp-1">{pet.name}</p>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold">待领养</span>
            </div>
            <p className="text-text-secondary text-sm">{pet.breed} • {pet.age} • 5 位申请人</p>
          </div>
          <button className="flex items-center justify-center size-8 rounded-full text-text-secondary hover:bg-black/5 dark:hover:bg-white/5">
            <span className="material-symbols-outlined">info</span>
          </button>
        </div>
      </div>

      {/* Sticky Filter Bar - Fixed the obscuring issue by giving it a solid sticky background and proper spacing */}
      <div className="sticky top-[72px] z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md py-3 border-b border-transparent">
        <div className="flex gap-3 px-4 overflow-x-auto no-scrollbar items-center">
          {(['all', 'new', 'chatting', 'processed'] as const).map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`flex h-9 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 transition-all shadow-sm ${filter === f ? 'bg-primary text-white' : 'bg-surface-light dark:bg-surface-dark border border-gray-100 dark:border-stone-700 text-text-secondary'}`}
            >
              <span className="text-sm font-bold leading-normal">{f === 'all' ? '全部' : f === 'new' ? '新申请' : f === 'chatting' ? '沟通中' : '已处理'}</span>
              {f === 'new' && <div className="size-1.5 rounded-full bg-red-500"></div>}
            </button>
          ))}
        </div>
      </div>

      {/* Applications List */}
      <div className="flex flex-col gap-4 px-4 py-4 pb-20">
        {filteredApps.length > 0 ? (
          filteredApps.map(app => (
            <div key={app.id} className={`flex flex-col gap-3 bg-surface-light dark:bg-surface-dark p-5 rounded-2xl shadow-sm border border-stone-100 dark:border-stone-800 relative overflow-hidden transition-all active:scale-[0.99] ${app.status === 'chatting' ? 'border-l-4 border-l-blue-400' : ''}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img src={app.avatar} alt={app.applicantName} className="size-12 rounded-full border border-gray-100 dark:border-white/10 object-cover" />
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold">{app.applicantName}</h3>
                      <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/30 px-2 py-0.5 rounded-full">
                        <span className="text-green-700 dark:text-green-400 text-[10px] font-bold">{app.matchPercentage}% 匹配</span>
                      </div>
                    </div>
                    <span className="text-text-secondary text-[11px] mt-0.5">{app.appliedTime}</span>
                  </div>
                </div>
                <button className="flex items-center justify-center size-8 rounded-full text-text-secondary hover:bg-black/5 dark:hover:bg-white/5">
                  <span className="material-symbols-outlined">more_horiz</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {app.tags.map(tag => (
                  <span key={tag} className="px-2.5 py-1 rounded-md bg-stone-50 dark:bg-stone-800 text-stone-600 dark:text-stone-300 text-[11px] font-medium">{tag}</span>
                ))}
              </div>
              <p className="text-text-secondary text-sm leading-relaxed line-clamp-2">"{app.quote}"</p>
              <div className="flex gap-3 pt-4 mt-1 border-t border-gray-50 dark:border-white/5">
                <button className="flex-1 h-10 flex items-center justify-center rounded-xl bg-stone-50 dark:bg-stone-800 border border-transparent text-sm font-bold text-stone-600 dark:text-stone-300 hover:bg-stone-100 transition-colors">拒绝</button>
                <button className="flex-1 h-10 flex items-center justify-center rounded-xl bg-primary/10 text-primary text-sm font-bold hover:bg-primary/20 transition-colors">私信</button>
                <button className="flex-1 h-10 flex items-center justify-center rounded-xl bg-primary text-white text-sm font-bold shadow-md shadow-primary/20 hover:bg-primary-dark transition-colors">通过</button>
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-20 opacity-40">
            <span className="material-symbols-outlined text-5xl mb-3">inbox</span>
            <p className="text-sm font-medium">暂无此类申请</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdoptionReview;
