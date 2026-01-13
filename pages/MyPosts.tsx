
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MOCK_PETS, MOCK_APPLICATIONS } from '../constants';

const MyPosts: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'posts' | 'applications'>('posts');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark pb-32">
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="size-10 flex items-center justify-center rounded-full hover:bg-black/5">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold">我的发布管理</h2>
        <div className="size-10"></div>
      </header>

      <div className="px-4 py-2 sticky top-[60px] z-10 bg-background-light dark:bg-background-dark">
        <div className="flex h-12 w-full items-center justify-center rounded-full bg-[#ebe8e4] dark:bg-[#32281e] p-1.5 shadow-inner">
          <button 
            onClick={() => setActiveTab('posts')}
            className={`flex-1 h-full rounded-full font-bold text-sm transition-all ${activeTab === 'posts' ? 'bg-white dark:bg-surface-dark shadow-sm text-text-main dark:text-white' : 'text-text-secondary'}`}
          >
            我的发布
          </button>
          <button 
            onClick={() => setActiveTab('applications')}
            className={`flex-1 h-full rounded-full font-bold text-sm transition-all ${activeTab === 'applications' ? 'bg-white dark:bg-surface-dark shadow-sm text-text-main dark:text-white' : 'text-text-secondary'}`}
          >
            领养申请
          </button>
        </div>
      </div>

      <main className="p-4 flex flex-col gap-4">
        {activeTab === 'posts' ? (
          <>
            {MOCK_PETS.map((pet, idx) => (
              <div key={pet.id} className="flex gap-4 bg-white dark:bg-surface-dark p-4 rounded-xl shadow-sm group border border-stone-100 dark:border-white/5">
                <div className="relative shrink-0">
                  <img src={pet.images[0]} alt={pet.name} className="size-[100px] rounded-2xl object-cover" />
                  <div className={`absolute -top-2 -left-2 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-sm flex items-center gap-1 ${idx === 0 ? 'bg-primary text-white' : 'bg-green-100 text-green-700'}`}>
                    <span className="material-symbols-outlined text-[12px]">{idx === 0 ? 'search' : 'check_circle'}</span>
                    <span>{idx === 0 ? '寻找中' : '已领养'}</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col justify-between py-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <div className="truncate pr-2">
                      <h3 className="text-lg font-bold truncate">{pet.name} • {pet.age}</h3>
                      <p className="text-text-secondary text-sm font-medium truncate">{pet.breed}</p>
                    </div>
                    <button className="text-text-secondary hover:text-primary transition-colors">
                      <span className="material-symbols-outlined text-[20px]">edit</span>
                    </button>
                  </div>
                  <div className="flex items-center gap-4 mt-2 pt-3 border-t border-black/5">
                    <div className="flex items-center gap-1 text-text-secondary text-xs font-bold">
                      <span className="material-symbols-outlined text-[16px]">visibility</span> 342
                    </div>
                    <div className="flex items-center gap-1 text-text-secondary text-xs font-bold">
                      <span className="material-symbols-outlined text-[16px]">favorite</span> 28
                    </div>
                    <div className="flex-1 text-right">
                      <Link to={`/pet/${pet.id}`} className="text-xs text-primary font-bold">查看详情 &gt;</Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="mt-4 flex flex-col items-center justify-center p-8 opacity-40">
              <span className="material-symbols-outlined text-4xl mb-2">pets</span>
              <p className="text-sm text-center">所有宠物都在这里了</p>
            </div>
          </>
        ) : (
          <>
            {MOCK_APPLICATIONS.map((app) => (
              <div key={app.id} className="bg-white dark:bg-surface-dark p-4 rounded-2xl shadow-sm border border-stone-100 dark:border-white/5 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <img src={app.avatar} alt={app.applicantName} className="size-12 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-base">{app.applicantName}</h4>
                      <div className="flex items-center gap-1">
                        <span className="text-xs text-text-secondary">{app.appliedTime}</span>
                        <span className="text-xs text-green-600 font-bold bg-green-50 px-1.5 py-0.5 rounded">{app.matchPercentage}% 匹配</span>
                      </div>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-[10px] font-bold ${app.status === 'new' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                    {app.status === 'new' ? '待处理' : '沟通中'}
                  </div>
                </div>
                <p className="text-sm text-text-secondary line-clamp-2 italic">"{app.quote}"</p>
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 py-2 text-xs font-bold rounded-lg border border-stone-100 dark:border-white/10 hover:bg-stone-50 transition-colors">忽略</button>
                  <button 
                    onClick={() => navigate(`/adoption-review/${app.id}`)}
                    className="flex-[2] py-2 text-xs font-bold rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    查看完整申请
                  </button>
                </div>
              </div>
            ))}
            {MOCK_APPLICATIONS.length === 0 && (
              <div className="mt-12 flex flex-col items-center justify-center p-8 opacity-40">
                <span className="material-symbols-outlined text-5xl mb-3">assignment_ind</span>
                <p className="text-base font-medium text-center">暂无领养申请</p>
              </div>
            )}
          </>
        )}
      </main>

      {/* Fixed: Floating action button position centered and elevated to avoid bottom nav overlap */}
      <div className="fixed bottom-28 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => navigate('/post-pet')}
          className="flex h-14 items-center gap-2 rounded-full bg-primary text-white px-8 shadow-xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[24px]">add</span>
          <span className="text-base font-bold">发布送养</span>
        </button>
      </div>
    </div>
  );
};

export default MyPosts;
